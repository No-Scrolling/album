import { Button, Screen, navigate, useRouteParams } from "ink";

export default function CollectionOptions() {
  const { id } = useRouteParams("/collection/[id]/options");
  return <Screen title="Collection">
    <Button onPress={() => navigate({ path: "/collection/[id]/rename", params: { id } })}>Rename</Button>
    <Button onPress={() => navigate({ path: "/collection/[id]/delete", params: { id } })}>Delete collection</Button>
  </Screen>;
}
