import { useState } from "react";
import { Screen, Text, TextInput, back, useAction, useRouteParams } from "ink";
import { check } from "ink/icons";
import { updateCollections } from "../../lib/collections";
import { useLibrary } from "../../lib/library";
import { countLabel } from "../../lib/format";

export default function NewCollection() {
  const { add } = useRouteParams();
  const { staged, finish, setView } = useLibrary();
  const adding = add === "1";
  const [name, setName] = useState("");
  const create = useAction(async () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    await updateCollections(all => [
      { id, name: trimmed, items: adding ? [...staged] : [], created: Date.now() },
      ...all,
    ]);
    // From Show, the grid opens the new collection; from Add to, it returns to the selection.
    if (adding) finish(); else setView({ collection: id });
    back();
    back();
  });
  return <Screen title="New collection"
    rightAction={name.trim() ? { icon: check, onPress: create.run } : undefined}>
    <TextInput value={name} onChange={setName} placeholder="Name" action="done" onSubmit={create.run} autoFocus />
    {adding && <Text size={18}>{`${countLabel(staged.length)} will be added.`}</Text>}
    {create.status === "error" && <Text size={18}>{create.error.message}</Text>}
  </Screen>;
}
