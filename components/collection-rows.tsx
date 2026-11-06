import { List, Row } from "ink";
import type { Collection } from "../lib/collections";
import { useLibrary } from "../lib/library";

export type ChoiceRow = { key: string; title: string; count: number; selected?: boolean; onPress: () => void; onLongPress?: () => void };

/** Rows with a name and an item count. */
export function ChoiceRows({ rows }: { rows: readonly ChoiceRow[] }) {
  return <List
    items={rows}
    keyExtractor={row => row.key}
    renderItem={row => <Row title={row.title} subtitle={row.count === 1 ? "1 item" : `${row.count} items`} selected={row.selected} onPress={row.onPress} onLongPress={row.onLongPress} />}
  />;
}

export function useCollectionRows(onPress: (collection: Collection) => void, selected?: string, onLongPress?: (collection: Collection) => void): ChoiceRow[] {
  const { collections, counts } = useLibrary();
  return collections.map(collection => ({
    key: collection.id, title: collection.name, count: counts.groups[collection.id] ?? 0,
    selected: collection.id === selected, onPress: () => onPress(collection),
    onLongPress: onLongPress && (() => onLongPress(collection)),
  }));
}
