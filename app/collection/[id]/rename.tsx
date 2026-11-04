import { useState } from "react";
import { Screen, TextInput, back, useAction, useRouteParams } from "ink";
import { check } from "ink/icons";
import { updateCollections } from "../../../lib/collections";
import { useLibrary } from "../../../lib/library";

export default function RenameCollection() {
  const { id } = useRouteParams("/collection/[id]/rename");
  const { collections } = useLibrary();
  const [name, setName] = useState(() => collections.find(entry => entry.id === id)?.name ?? "");
  const save = useAction(async () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    await updateCollections(all => all.map(entry => entry.id === id ? { ...entry, name: trimmed } : entry));
    back();
    back();
  });
  return <Screen title="Rename" rightAction={name.trim() ? { icon: check, onPress: save.run } : undefined}>
    <TextInput value={name} onChange={setName} placeholder="Name" action="done" onSubmit={save.run} autoFocus />
  </Screen>;
}
