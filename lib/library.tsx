import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { NativeError, useSnapshot } from "ink";
import { lightos } from "@ink/lightos";
import { mediaLibrary, type MediaCounts, type MediaItem, type MediaPage } from "@ink/files/library";
import { collectionsStore, updateCollections, type Collection } from "./collections";

type Status = "loading" | "ready" | "denied";
export type Filter = "all" | "image" | "video";
export const filterLabels: Record<Filter, string> = { all: "All", image: "Photos", video: "Videos" };
export type View = Filter | { collection: string };

type Library = {
  status: Status;
  error: Error | null;
  retry: () => void;
  view: View;
  setView: (view: View) => void;
  collection: Collection | undefined;
  visible: readonly MediaItem[];
  counts: MediaCounts;
  hasMore: boolean;
  loadMore: () => Promise<void>;
  collections: readonly Collection[];
  staged: readonly string[];
  stage: (ids: readonly string[]) => void;
  finished: number;
  finish: () => void;
  requestAccess: () => Promise<void>;
  remove: (ids: readonly string[]) => Promise<boolean>;
  updateItem: (item: MediaItem) => void;
};

type Loaded = { key: string; items: readonly MediaItem[]; cursor: string | null };
const LibraryContext = createContext<Library | null>(null);
const PAGE_SIZE = 32;
const PAGES_AHEAD = 6;
const EMPTY_IDS: readonly string[] = [];

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>("loading");
  const [error, setError] = useState<Error | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const current = useRef<Loaded | null>(null);
  const [counts, setCounts] = useState<MediaCounts>({ all: 0, image: 0, video: 0, groups: {} });
  const [view, setView] = useState<View>("all");
  const [staged, setStaged] = useState<readonly string[]>([]);
  const [finished, setFinished] = useState(0);
  const saved = useSnapshot(collectionsStore);
  const loading = useRef<AbortController | null>(null);
  const more = useRef<Promise<void> | null>(null);
  const prefetched = useRef(new Map<string, Promise<MediaPage | null>>());
  const collections = useMemo(() => saved.status === "ready" ? saved.data.collections : [], [saved]);
  const groups = useMemo(() => Object.fromEntries(collections.map(collection => [collection.id, collection.items])), [collections]);
  const collection = typeof view === "object" ? collections.find(entry => entry.id === view.collection) : undefined;
  const key = typeof view === "object" ? `collection:${view.collection}` : view;
  const kind = typeof view === "object" ? "all" : view;
  const ids = typeof view === "object" ? collection?.items ?? EMPTY_IDS : undefined;

  const publish = useCallback((next: Loaded) => { current.current = next; setLoaded(next); }, []);

  const publishPage = useCallback((items: readonly MediaItem[], cursor: string | null, signal: AbortSignal) => {
    publish({ key, items, cursor });
    // Each query prepares thumbnails. Keep a few small pages ready for a fling.
    const pages = prefetched.current;
    const prepare = async (cursor: string | null) => {
      for (let n = 0; n < PAGES_AHEAD && cursor && !signal.aborted; n++) {
        let request = pages.get(cursor);
        if (!request) {
          request = mediaLibrary.list({ kind, ids, cursor, limit: PAGE_SIZE, signal }).catch(() => null);
          pages.set(cursor, request);
        }
        const page = await request;
        if (!page) {
          if (pages.get(cursor) === request) pages.delete(cursor);
          return;
        }
        if (page.nextCursor === cursor) return;
        cursor = page.nextCursor;
      }
    };
    void prepare(cursor);
  }, [key, kind, ids, publish]);

  const load = useCallback(async () => {
    loading.current?.abort();
    const controller = new AbortController();
    loading.current = controller;
    more.current = null;
    prefetched.current = new Map();
    const previous = current.current?.key === key ? current.current : null;
    const target = Math.max(PAGE_SIZE, previous?.items.length ?? 0);
    if (!previous) setStatus("loading");
    setError(null);
    try {
      const [totals, first] = await Promise.all([
        mediaLibrary.counts({ groups, signal: controller.signal }),
        mediaLibrary.list({ kind, ids, limit: PAGE_SIZE, signal: controller.signal }),
      ]);
      let page = first;
      let items = page.items;
      // Refresh only the pages already browsed.
      while (items.length < target && page.nextCursor) {
        page = await mediaLibrary.list({ kind, ids, cursor: page.nextCursor, limit: PAGE_SIZE, signal: controller.signal });
        items = items.concat(page.items);
      }
      if (controller.signal.aborted) return;
      setCounts(totals);
      publishPage(items, page.nextCursor, controller.signal);
      setStatus("ready");
    } catch (error) {
      if (controller.signal.aborted) return;
      if (error instanceof NativeError && error.kind === "permission-denied") setStatus("denied");
      else setError(error instanceof Error ? error : new Error(String(error)));
    }
  }, [key, kind, ids, groups, publishPage]);

  const loadMore = useCallback((): Promise<void> => {
    const controller = loading.current;
    const previous = current.current;
    if (!controller || controller.signal.aborted || previous?.key !== key || !previous.cursor) return Promise.resolve();
    if (more.current) return more.current;
    const cursor = previous.cursor;
    const promise = (async () => {
      try {
        const request = prefetched.current.get(cursor);
        prefetched.current.delete(cursor);
        const prepared = await request;
        if (controller.signal.aborted || current.current?.cursor !== cursor) return;
        const page = prepared ?? await mediaLibrary.list({ kind, ids, cursor, limit: PAGE_SIZE, signal: controller.signal });
        const latest = current.current;
        if (controller.signal.aborted || latest?.key !== key || latest.cursor !== cursor) return;
        if (page.nextCursor === cursor) throw new NativeError("protocol", "Media pagination did not advance");
        const seen = new Set(latest.items.map(item => item.id));
        publishPage([...latest.items, ...page.items.filter(item => !seen.has(item.id))], page.nextCursor, controller.signal);
      } catch (error) {
        if (!controller.signal.aborted) throw error;
      }
    })();
    more.current = promise;
    return promise.finally(() => { if (more.current === promise) more.current = null; });
  }, [key, kind, ids, publishPage]);

  const requestAccess = useCallback(async () => {
    try {
      const permission = await lightos.requestPermission("photos-and-videos");
      if (permission === "granted") setAttempt(value => value + 1);
      else setStatus("denied");
    } catch (error) { setError(error instanceof Error ? error : new Error(String(error))); }
  }, []);

  useEffect(() => {
    if (saved.status !== "ready") return;
    let active = true;
    let stop: (() => void) | undefined;
    const failed = (error: unknown) => {
      if (active) setError(error instanceof Error ? error : new Error(String(error)));
    };
    setError(null);
    void lightos.getPermission("photos-and-videos").then(permission => {
      if (!active) return;
      if (permission !== "granted") { setStatus("denied"); return; }
      stop = mediaLibrary.watch(() => { void load(); }, failed);
      void load();
    }).catch(failed);
    return () => { active = false; stop?.(); loading.current?.abort(); };
  }, [load, attempt, saved.status]);

  useEffect(() => {
    if (typeof view === "object" && saved.status === "ready" && !collection) setView("all");
  }, [view, saved.status, collection]);

  const remove = useCallback(async (ids: readonly string[]) => {
    const deleted = await mediaLibrary.remove(ids);
    if (!deleted) return false;
    const gone = new Set(deleted);
    const latest = current.current;
    if (latest) publish({ ...latest, items: latest.items.filter(item => !gone.has(item.id)) });
    await updateCollections(collections => collections.map(collection => ({
      ...collection, items: collection.items.filter(id => !gone.has(id)),
    })));
    return true;
  }, [publish]);

  const updateItem = useCallback((updated: MediaItem) => {
    const latest = current.current;
    if (latest) publish({ ...latest, items: latest.items.map(item => item.id === updated.id ? updated : item) });
  }, [publish]);

  const ready = loaded?.key === key;
  const value: Library = {
    status: status === "ready" && !ready ? "loading" : status,
    error: saved.status === "error" ? saved.error : error,
    retry: () => {
      if (saved.status === "error") void collectionsStore.get().catch(error => setError(error instanceof Error ? error : new Error(String(error))));
      setAttempt(value => value + 1);
    },
    view, setView, collection, visible: ready ? loaded.items : [], counts,
    hasMore: ready && loaded.cursor !== null, loadMore, collections,
    staged, stage: ids => setStaged([...ids]),
    finished, finish: () => setFinished(value => value + 1),
    requestAccess, remove, updateItem,
  };
  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const library = useContext(LibraryContext);
  if (!library) throw new Error("useLibrary requires LibraryProvider");
  return library;
}

/** Select mode for a grid; it ends after a staged delete or add completes. */
export function useSelection() {
  const { finished } = useLibrary();
  const [selected, setSelected] = useState<ReadonlySet<string> | null>(null);
  const start = useRef(finished);
  useEffect(() => {
    if (start.current === finished) return;
    start.current = finished;
    setSelected(null);
  }, [finished]);
  return {
    selecting: selected !== null, selected,
    begin: (id?: string) => setSelected(new Set(id ? [id] : [])),
    cancel: () => setSelected(null),
    toggle: (id: string) => setSelected(previous => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    }),
  };
}
