import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { NativeError, useSnapshot } from "ink";
import { lightos } from "@ink/lightos";
import { mediaLibrary, type MediaItem } from "@ink/files/library";
import { collectionsStore, updateCollections, type Collection } from "./collections";

type Status = "loading" | "ready" | "denied";
export type Filter = "all" | "image" | "video";
export const filterLabels: Record<Filter, string> = { all: "All", image: "Photos", video: "Videos" };
/** What the grid shows: part of the library, or a collection by ID. */
export type View = Filter | { collection: string };

type Library = {
  status: Status;
  items: readonly MediaItem[];
  view: View;
  setView: (view: View) => void;
  /** The current view's collection, when it shows one. */
  collection: Collection | undefined;
  /** The current view's items, as the grid shows them. */
  visible: readonly MediaItem[];
  byId: ReadonlyMap<string, MediaItem>;
  collections: readonly Collection[];
  /** Items for an action screen, such as Delete or Add to collection. */
  staged: readonly string[];
  stage: (ids: readonly string[]) => void;
  /** Increments after staged items are deleted or added, so grids leave select mode. */
  finished: number;
  finish: () => void;
  requestAccess: () => Promise<void>;
  remove: (ids: readonly string[]) => Promise<boolean>;
  /** Turns a photo a quarter clockwise; the file is saved in the background. */
  rotate: (id: string) => void;
};

const LibraryContext = createContext<Library | null>(null);

const FIRST_PAGE = 90;
const PAGE = 1000;

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>("loading");
  const [items, setItems] = useState<readonly MediaItem[]>([]);
  const [view, setView] = useState<View>("all");
  const [staged, setStaged] = useState<readonly string[]>([]);
  const [finished, setFinished] = useState(0);
  const saved = useSnapshot(collectionsStore);
  const loading = useRef<AbortController | null>(null);
  const version = useRef<string | null>(null);
  const listed = useRef(false);

  const load = useCallback(async () => {
    loading.current?.abort();
    const controller = new AbortController();
    loading.current = controller;
    try {
      const first = !listed.current;
      let page = await mediaLibrary.list({ limit: first ? FIRST_PAGE : PAGE, signal: controller.signal });
      // Unchanged libraries keep the current items, so reopening the app costs one small query.
      if (page.version === version.current) return;
      let loaded = page.items;
      // The first launch shows the newest page at once; later reloads replace the list only
      // when complete, so the grid and viewer never lose items further down.
      if (first) { setItems(loaded); setStatus("ready"); listed.current = true; }
      while (page.nextCursor) {
        page = await mediaLibrary.list({ cursor: page.nextCursor, limit: PAGE, signal: controller.signal });
        loaded = loaded.concat(page.items);
        if (first) setItems(loaded);
      }
      setItems(loaded);
      setStatus("ready");
      version.current = page.version;
      void mediaLibrary.preparePreviews({ signal: controller.signal }).catch(() => {});
    } catch (error) {
      if (controller.signal.aborted) return;
      if (error instanceof NativeError && error.kind === "permission-denied") setStatus("denied");
      else throw error;
    }
  }, []);

  const requestAccess = useCallback(async () => {
    const permission = await lightos.requestPermission("photos-and-videos");
    if (permission === "granted") await load();
    else setStatus("denied");
  }, [load]);

  useEffect(() => {
    void lightos.getPermission("photos-and-videos").then(permission => {
      if (permission === "granted") void load(); else setStatus("denied");
    });
    const stop = mediaLibrary.watch(() => { void load(); });
    return () => { stop(); loading.current?.abort(); };
  }, [load]);

  const byId = useMemo(() => new Map(items.map(item => [item.id, item])), [items]);
  const collections = useMemo(() => saved.status === "ready" ? saved.data.collections : [], [saved]);
  const collection = typeof view === "object" ? collections.find(entry => entry.id === view.collection) : undefined;
  const collectionItems = useMemo(() => collection ? sortedItems(collection, byId) : null, [collection, byId]);
  const visible = useMemo(() => collectionItems ?? (view === "image" || view === "video"
    ? items.filter(item => item.mimeType.startsWith(`${view}/`)) : items), [collectionItems, items, view]);
  // A deleted collection returns the grid to the whole library.
  useEffect(() => { if (typeof view === "object" && saved.status === "ready" && !collection) setView("all"); }, [view, saved, collection]);

  const remove = useCallback(async (ids: readonly string[]) => {
    const deleted = await mediaLibrary.remove(ids);
    if (!deleted) return false;
    const gone = new Set(deleted);
    setItems(previous => previous.filter(item => !gone.has(item.id)));
    await updateCollections(collections => collections.map(collection => ({
      ...collection, items: collection.items.filter(id => !gone.has(id)),
    })));
    return true;
  }, []);

  // Taps rotate on screen immediately; files are saved one at a time, combining quick taps.
  const rotations = useRef(new Map<string, number>());
  const saving = useRef(false);
  const rotate = useCallback((id: string) => {
    rotations.current.set(id, (rotations.current.get(id) ?? 0) + 1);
    if (saving.current) return;
    saving.current = true;
    void (async () => {
      try {
        for (let next = rotations.current.entries().next(); !next.done; next = rotations.current.entries().next()) {
          const [target, turns] = next.value;
          rotations.current.delete(target);
          const degrees = turns % 4 * 90;
          if (degrees !== 90 && degrees !== 180 && degrees !== 270) continue;
          const updated = await mediaLibrary.rotate(target, degrees).catch(() => null);
          if (updated) setItems(previous => previous.map(item => item.id === target ? updated : item));
        }
      } finally { saving.current = false; }
    })();
  }, []);

  const value = useMemo<Library>(() => ({
    status, items, view, setView, collection, visible, byId, collections,
    staged, stage: ids => setStaged([...ids]),
    finished, finish: () => setFinished(value => value + 1),
    requestAccess, remove, rotate,
  }), [status, items, view, collection, visible, byId, collections, staged, finished, requestAccess, remove, rotate]);
  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const library = useContext(LibraryContext);
  if (!library) throw new Error("useLibrary requires LibraryProvider");
  return library;
}

/** A collection's items that still exist, newest additions first. */
export function sortedItems(collection: Collection, byId: ReadonlyMap<string, MediaItem>) {
  return collection.items.map(id => byId.get(id)).filter((item): item is MediaItem => !!item)
    .sort((a, b) => b.added - a.added || (a.id < b.id ? 1 : -1));
}

/** Select mode for a grid; it ends after a staged delete or add completes. */
export function useSelection() {
  const { finished } = useLibrary();
  const [selecting, setSelecting] = useState(false);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const start = useRef(finished);
  useEffect(() => {
    if (start.current === finished) return;
    start.current = finished;
    setSelecting(false);
    setSelected(new Set());
  }, [finished]);
  return {
    selecting, selected,
    begin: (id?: string) => { setSelecting(true); setSelected(new Set(id ? [id] : [])); },
    cancel: () => { setSelecting(false); setSelected(new Set()); },
    toggle: (id: string) => setSelected(previous => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    }),
  };
}
