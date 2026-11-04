import { List, Row } from "ink";
import type { MediaItem } from "@ink/files/library";
import type { Collection } from "../lib/collections";
import { sortedItems, useLibrary } from "../lib/library";
import { countLabel } from "../lib/format";

export type ChoiceRow = { key: string; title: string; items: readonly MediaItem[]; selected?: boolean; onPress: () => void; onLongPress?: () => void };

/** Rows with a name and an item count. */
export function ChoiceRows({ rows }: { rows: readonly ChoiceRow[] }) {
  return <List
    items={rows.map(row => ({ key: row.key, title: row.title, selected: row.selected, onPress: row.onPress, onLongPress: row.onLongPress,
      count: countLabel(row.items.length) }))}
    keyExtractor={row => row.key}
    renderItem={row => <Row title={row.title} subtitle={row.count} selected={row.selected} onPress={row.onPress} onLongPress={row.onLongPress} />}
  />;
}

export function useCollectionRows(onPress: (collection: Collection) => void, selected?: string, onLongPress?: (collection: Collection) => void): ChoiceRow[] {
  const { collections, byId } = useLibrary();
  return collections.map(collection => ({
    key: collection.id, title: collection.name, items: sortedItems(collection, byId),
    selected: collection.id === selected, onPress: () => onPress(collection),
    onLongPress: onLongPress && (() => onLongPress(collection)),
  }));
}
