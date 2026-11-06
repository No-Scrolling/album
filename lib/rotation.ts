import { useRef, useState } from "react";
import { fullSource, mediaLibrary, type MediaItem } from "@ink/files/library";

type Rotation = { item: MediaItem; turns: number; saved: number; error: Error | null };
const angles = [0, 90, 180, 270] as const;

/** Keeps the original photo and its dimensions stable while quarter turns save in order. */
export function usePhotoRotation(onSaved: (item: MediaItem) => void) {
  const entries = useRef(new Map<string, Rotation>());
  const saving = useRef(false);
  const [shown, setShown] = useState<Record<string, Rotation>>({});

  function publish(id: string, entry: Rotation) {
    const snapshot = { ...entry };
    setShown(previous => ({ ...previous, [id]: snapshot }));
  }

  function rotate(item: MediaItem) {
    const entry = entries.current.get(item.id) ?? { item, turns: 0, saved: 0, error: null };
    entry.turns++;
    entry.error = null;
    entries.current.set(item.id, entry);
    publish(item.id, entry);
    if (saving.current) return;
    saving.current = true;
    void (async () => {
      try {
        for (;;) {
          const pending = [...entries.current].find(([, entry]) => entry.saved !== entry.turns);
          if (!pending) break;
          const [id, entry] = pending;
          const target = entry.turns;
          const degrees = angles[(target - entry.saved) % 4];
          if (degrees === 0) { entry.saved = target; continue; }
          try {
            const updated = await mediaLibrary.rotate(id, degrees);
            if (updated) { entry.saved = target; onSaved(updated); }
            else entry.turns = entry.saved;
          } catch (error) {
            entry.turns = entry.saved;
            entry.error = error instanceof Error ? error : new Error(String(error));
          }
          publish(id, entry);
        }
      } finally { saving.current = false; }
    })();
  }

  function image(item: MediaItem) {
    const entry = shown[item.id];
    const original = entry?.item ?? item;
    return {
      src: original.mimeType.startsWith("video/") ? original.src : fullSource(original),
      width: original.width || 1,
      height: original.height || 1,
      rotation: angles[(entry?.turns ?? 0) % 4],
      error: entry?.error ?? null,
    };
  }

  return { image, rotate };
}
