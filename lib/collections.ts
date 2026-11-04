import { createStore } from "@ink/store";

export type Collection = {
  id: string;
  name: string;
  /** Media library IDs, such as `image:42`. */
  items: string[];
  created: number;
};

type Saved = { collections: Collection[] };

function decodeCollection(value: unknown): Collection {
  if (typeof value !== "object" || value === null) throw new Error("Invalid collection");
  const { id, name, items, created } = value as Record<string, unknown>;
  if (typeof id !== "string" || typeof name !== "string" || typeof created !== "number"
    || !Array.isArray(items) || !items.every(item => typeof item === "string")) throw new Error("Invalid collection");
  return { id, name, items, created };
}

export const collectionsStore = createStore<Saved>({
  key: "album.collections",
  version: 1,
  initial: { collections: [] },
  decode(value: unknown): Saved {
    if (typeof value !== "object" || value === null || !("collections" in value) || !Array.isArray(value.collections)) {
      throw new Error("Invalid collections");
    }
    return { collections: value.collections.map(decodeCollection) };
  },
});

export function updateCollections(change: (collections: Collection[]) => Collection[]) {
  return collectionsStore.update(saved => ({ collections: change(saved.collections) }));
}
