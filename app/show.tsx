import { useMemo } from "react";
import { Screen, back, navigate } from "ink";
import { add } from "ink/icons";
import { ChoiceRows, useCollectionRows, type ChoiceRow } from "../components/collection-rows";
import { filterLabels, useLibrary, type Filter, type View } from "../lib/library";

/** Chooses what the grid shows: all items, photos, videos or a collection. */
export default function Show() {
  const { items, view, setView } = useLibrary();
  const choose = (next: View) => { setView(next); back(); };
  const filters = useMemo(() => (Object.keys(filterLabels) as Filter[]).map((filter): ChoiceRow => ({
    key: filter, title: filterLabels[filter], selected: view === filter, onPress: () => choose(filter),
    items: filter === "all" ? items : items.filter(item => item.mimeType.startsWith(`${filter}/`)),
  })), [items, view]);
  const collections = useCollectionRows(collection => choose({ collection: collection.id }),
    typeof view === "object" ? view.collection : undefined,
    collection => navigate({ path: "/collection/[id]/options", params: { id: collection.id } }));
  return <Screen title="Show" rightAction={{ icon: add, onPress: () => navigate("/collections/new") }}>
    <ChoiceRows rows={[...filters, ...collections]} />
  </Screen>;
}
