import { Confirmation, back, useAction, useRouteParams } from "ink";
import { updateCollections } from "../../../lib/collections";
import { useLibrary } from "../../../lib/library";

export default function DeleteCollection() {
  const { id } = useRouteParams("/collection/[id]/delete");
  const { collections } = useLibrary();
  const name = collections.find(entry => entry.id === id)?.name ?? "this collection";
  const remove = useAction(async () => {
    await updateCollections(all => all.filter(entry => entry.id !== id));
    back();
    back();
  });
  return <Confirmation title="Delete collection" confirmLabel="Delete" onConfirm={remove.run}
    pending={remove.status === "pending"} pendingLabel="Deleting…">
    {`Delete ${name}? Its photos and videos stay in your library.`}
  </Confirmation>;
}
