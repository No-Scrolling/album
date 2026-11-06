import { EmptyState, navigate, type ActionBarItem, type IconAsset } from "ink";
import { MediaGrid, MediaGridScreen, type MediaItem } from "@ink/files/library";
import { useLibrary, useSelection } from "../lib/library";

/** A media grid with Select mode. Tapping opens the viewer; long press starts selecting. */
export function GridScreen({ title, onTitlePress, titleIcon, rightAction, items, hasMore, onLoadMore, emptyTitle, selectAction }: {
  title?: string;
  onTitlePress?: () => void;
  titleIcon?: IconAsset;
  rightAction?: { icon: IconAsset; onPress: () => void };
  items: readonly MediaItem[];
  hasMore: boolean;
  onLoadMore: () => Promise<void>;
  emptyTitle: string;
  /** The middle action in Select mode, applied to the selected items. */
  selectAction: (ids: string[]) => NonNullable<ActionBarItem>;
}) {
  const { stage } = useLibrary();
  const selection = useSelection();
  const ids = items.filter(item => selection.selected?.has(item.id)).map(item => item.id);
  const none = ids.length === 0;
  const actionBar: ActionBarItem[] = selection.selecting ? [
    { label: "Cancel", onPress: selection.cancel },
    { ...selectAction(ids), disabled: none },
    { label: "Delete", disabled: none, onPress: () => { stage(ids); navigate("/delete"); } },
  ] : [
    null,
    { label: "Select", disabled: items.length === 0, onPress: () => selection.begin() },
    null,
  ];
  return <MediaGridScreen title={title} onTitlePress={selection.selecting ? undefined : onTitlePress} titleIcon={titleIcon} rightAction={selection.selecting ? undefined : rightAction} actionBar={actionBar}>
    {items.length === 0 ? <EmptyState title={emptyTitle} /> : <MediaGrid
      items={items}
      hasMore={hasMore}
      onLoadMore={onLoadMore}
      selected={selection.selected}
      onPress={item => {
        if (selection.selecting) selection.toggle(item.id);
        else navigate({ path: "/view", params: { id: item.id } });
      }}
      onLongPress={item => { if (!selection.selecting) selection.begin(item.id); else selection.toggle(item.id); }}
    />}
  </MediaGridScreen>;
}
