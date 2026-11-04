import { Confirmation, back, useAction } from "ink";
import { useLibrary } from "../lib/library";
import { countLabel } from "../lib/format";

export default function Delete() {
  const { staged, byId, remove, finish } = useLibrary();
  const videos = staged.filter(id => byId.get(id)?.mimeType.startsWith("video/")).length;
  const noun = staged.length === 1 ? (videos ? "this video" : "this photo")
    : videos === staged.length ? `${staged.length} videos` : videos ? countLabel(staged.length) : `${staged.length} photos`;
  const confirm = useAction(async () => {
    if (await remove(staged)) finish();
    back();
  });
  return <Confirmation
    title="Delete"
    confirmLabel="Delete"
    pending={confirm.status === "pending"}
    pendingLabel="Deleting…"
    onConfirm={confirm.run}
  >
    {`Delete ${noun} from this phone? ${staged.length === 1 ? "It" : "They"} will also leave every collection.${confirm.status === "error" ? `\n\n${confirm.error.message}` : ""}`}
  </Confirmation>;
}
