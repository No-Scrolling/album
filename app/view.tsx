import { useEffect, useRef, useState } from "react";
import { Button, ErrorState, Image, Screen, Stack, Text, back, navigate, useAction, useRouteParams } from "ink";
import { deleteIcon, libraryAdd, rotate90DegreesCw } from "ink/icons";
import { contentUri, type MediaItem } from "@ink/files/library";
import { useVideo, VideoProgress } from "@ink/video";
import { useLibrary } from "../lib/library";
import { formatAdded } from "../lib/format";
import { usePhotoRotation } from "../lib/rotation";

export default function Viewer() {
  const { id } = useRouteParams();
  const library = useLibrary();
  const items = library.visible;
  const [current, setCurrent] = useState(String(id));
  const [chrome, setChrome] = useState(true);
  const photos = usePhotoRotation(library.updateItem);
  const more = useAction(library.loadMore);
  const advance = useRef<string | null>(null);
  const position = useRef(0);
  let index = items.findIndex(item => item.id === current);
  // A deleted item is replaced by the one that moved into its place.
  if (index < 0) index = Math.min(position.current, items.length - 1);
  position.current = Math.max(index, 0);
  const item: MediaItem | undefined = items[index];
  const next = items[index + 1];
  useEffect(() => {
    if (library.status === "loading" || library.error) return;
    if (!item) back();
    else if (item.id !== current) setCurrent(item.id);
  }, [item, current, library.status, library.error]);
  useEffect(() => {
    if (library.status === "ready" && library.hasMore && index >= items.length - 5
      && more.status !== "pending" && more.status !== "error") more.run();
  }, [library.status, library.hasMore, index, items.length, more.status, more.run]);
  useEffect(() => {
    if (advance.current === current && next) {
      advance.current = null;
      setCurrent(next.id);
    }
  }, [current, next]);
  const video = !!item?.mimeType.startsWith("video/");
  const player = useVideo(item && video ? contentUri(item) : null);
  if (library.error) return <Screen><ErrorState message={library.error.message} onRetry={library.retry} /></Screen>;
  if (!item) return <Screen immersive />;

  const previous = items[index - 1];
  const { error, ...image } = photos.image(item);
  const failure = error ?? player.error;
  return <Screen
    title={formatAdded(item.added)}
    immersive={!chrome}
    overlayBars
    overlay={(video || failure || more.status === "error") && <Stack gap={16}>
      {video && <VideoProgress video={player} />}
      {failure && <Text size={18}>{failure.message}</Text>}
      {more.status === "error" && <>
        <Text size={18}>{more.error.message}</Text>
        <Button onPress={more.run}>Try again</Button>
      </>}
    </Stack>}
    actionBar={[
      video ? null : { icon: rotate90DegreesCw, onPress: () => photos.rotate(item) },
      { icon: libraryAdd, onPress: () => { library.stage([item.id]); navigate("/add"); } },
      { icon: deleteIcon, onPress: () => { library.stage([item.id]); navigate("/delete"); } },
    ]}
  >
    <Image
      key={item.id}
      {...image}
      fit="contain"
      bleed
      zoomable={!video}
      preload={[next, previous].filter((entry): entry is MediaItem => !!entry).map(entry => photos.image(entry).src)}
      videoController={player.id}
      playIcon={video && !player.rendered && !player.playing}
      onPress={video ? player.toggle : () => setChrome(visible => !visible)}
      hasNext={!!next || library.hasMore}
      hasPrevious={!!previous}
      onSwipe={direction => {
        advance.current = null;
        const target = direction === "next" ? next : previous;
        if (target) setCurrent(target.id);
        else if (direction === "next" && library.hasMore) {
          advance.current = item.id;
          more.run();
        }
      }}
    />
  </Screen>;
}
