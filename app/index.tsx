import { EmptyState, Screen, navigate, useAction } from "ink";
import { keyboardArrowDown, moreHoriz } from "ink/icons";
import { GridScreen } from "../components/grid-screen";
import { updateCollections } from "../lib/collections";
import { filterLabels, useLibrary } from "../lib/library";

export default function Library() {
  const { status, visible, view, collection, requestAccess, stage, finish } = useLibrary();
  const removeItems = useAction(async (ids: string[]) => {
    const gone = new Set(ids);
    await updateCollections(all => all.map(entry => entry.id === collection?.id
      ? { ...entry, items: entry.items.filter(item => !gone.has(item)) } : entry));
    finish();
  });
  if (status === "denied") return <Screen>
    <EmptyState title="Album needs access to your photos and videos"
      action={{ label: "Allow access", onPress: () => { void requestAccess(); } }} />
  </Screen>;
  if (status === "loading") return <Screen />;
  return <GridScreen
    title={collection ? collection.name : filterLabels[typeof view === "object" ? "all" : view]}
    titleIcon={keyboardArrowDown}
    onTitlePress={() => navigate("/show")}
    rightAction={collection && { icon: moreHoriz, onPress: () => navigate({ path: "/collection/[id]/options", params: { id: collection.id } }) }}
    items={visible}
    emptyTitle={collection ? "Empty" : view === "image" ? "No photos" : view === "video" ? "No videos" : "No photos or videos"}
    selectAction={ids => collection
      ? { label: "Remove", onPress: () => removeItems.run(ids) }
      : { label: "Add to", onPress: () => { stage(ids); navigate("/add"); } }}
  />;
}
