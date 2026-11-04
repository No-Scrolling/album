import { Button, Screen, Stack, navigate, useRouteParams } from "ink";

export default function CollectionOptions() {
  const { id } = useRouteParams("/collection/[id]/options");
  return <Screen title="Collection">
    <Stack gap={47}>
      <Button onPress={() => navigate({ path: "/collection/[id]/rename", params: { id } })}>Rename</Button>
      <Button onPress={() => navigate({ path: "/collection/[id]/delete", params: { id } })}>Delete collection</Button>
    </Stack>
  </Screen>;
}
