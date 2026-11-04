import { Button, Screen, back, navigate, useAction } from "ink";
import { add } from "ink/icons";
import { ChoiceRows, useCollectionRows } from "../components/collection-rows";
import { updateCollections } from "../lib/collections";
import { useLibrary } from "../lib/library";
import { countLabel } from "../lib/format";

export default function AddToCollection() {
  const { staged, finish } = useLibrary();
  const save = useAction(async (id: string) => {
    await updateCollections(all => all.map(collection => collection.id === id
      ? { ...collection, items: [...new Set([...staged, ...collection.items])] } : collection));
    finish();
    back();
  });
  const rows = useCollectionRows(collection => save.run(collection.id));
  return <Screen title={`Add ${countLabel(staged.length)}`}
    header={<Button icon={add} onPress={() => navigate({ path: "/collections/new", params: { add: "1" } })}>New collection</Button>}>
    {rows.length > 0 && <ChoiceRows rows={rows} />}
  </Screen>;
}
