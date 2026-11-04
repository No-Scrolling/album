import { useEffect, useRef, useState } from "react";
import { Image, Screen, back, navigate, useRouteParams } from "ink";
import { deleteIcon, libraryAdd, rotate90DegreesCw } from "ink/icons";
import { contentUri, fullSource, type MediaItem } from "@ink/files/library";
import { useVideo, VideoProgress } from "@ink/video";
import { useLibrary } from "../lib/library";
import { formatAdded } from "../lib/format";

const source = (item: MediaItem) => item.mimeType.startsWith("video/") ? item.src : fullSource(item);

// Rotated photos keep showing the source they opened with, turned on screen, while the file saves.
type Shown = Record<string, { src: string; turns: number }>;

export default function Viewer() {
  const { id } = useRouteParams();
  const library = useLibrary();
  const items = library.visible;
  const [current, setCurrent] = useState(String(id));
  const [chrome, setChrome] = useState(true);
  const [shown, setShown] = useState<Shown>({});
  const position = useRef(0);
  let index = items.findIndex(item => item.id === current);
  // A deleted item is replaced by the one that moved into its place.
  if (index < 0) index = Math.min(position.current, items.length - 1);
  position.current = Math.max(index, 0);
  const item: MediaItem | undefined = items[index];
  useEffect(() => {
    if (!item) back();
    else if (item.id !== current) setCurrent(item.id);
  }, [item, current]);
  const video = !!item?.mimeType.startsWith("video/");
  const player = useVideo(item && video ? contentUri(item) : null);
  if (!item) return <Screen immersive />;

  const previous = items[index - 1];
  const next = items[index + 1];
  const src = (entry: MediaItem) => shown[entry.id]?.src ?? source(entry);
  const rotate = () => {
    setShown(previous => ({ ...previous, [item.id]: { src: src(item), turns: (previous[item.id]?.turns ?? 0) + 1 } }));
    library.rotate(item.id);
  };
  return <Screen
    title={formatAdded(item.added)}
    immersive={!chrome}
    overlayBars
    actionBar={[
      video ? null : { icon: rotate90DegreesCw, onPress: rotate },
      { icon: libraryAdd, onPress: () => { library.stage([item.id]); navigate("/add"); } },
      { icon: deleteIcon, onPress: () => { library.stage([item.id]); navigate("/delete"); } },
    ]}
  >
    <Image
      key={item.id}
      src={src(item)}
      rotation={([0, 90, 180, 270] as const)[(shown[item.id]?.turns ?? 0) % 4]}
      width={item.width || 1}
      height={item.height || 1}
      fit="contain"
      bleed
      zoomable={!video}
      preload={[next, previous].filter((entry): entry is MediaItem => !!entry).map(src)}
      videoController={player.id}
      playIcon={video && !player.rendered && !player.playing}
      onPress={video ? player.toggle : () => setChrome(visible => !visible)}
      hasNext={!!next}
      hasPrevious={!!previous}
      onSwipe={direction => {
        const target = direction === "next" ? next : previous;
        if (target) setCurrent(target.id);
      }}
    />
    {video && <VideoProgress video={player} />}
  </Screen>;
}
