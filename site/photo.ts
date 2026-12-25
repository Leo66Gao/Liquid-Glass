import { PHOTOS } from "../examples/shared/photos";
import cove from "./photos/cove.avif";
import covePhone from "./photos/cove-phone.avif";
import pier from "./photos/pier.avif";
import pierPhone from "./photos/pier-phone.avif";
import stars from "./photos/stars.avif";
import starsPhone from "./photos/stars-phone.avif";
import summit from "./photos/summit.avif";
import summitPhone from "./photos/summit-phone.avif";

export type PhotoId = (typeof PHOTOS)[number]["id"];

/**
 * Each photo as large as the page shows it at 2x (1664 px), and the middle of it at 3x for phones
 * (1488 x 1320). Denser screens, zoomed pages and old browsers take the whole photo.
 */
const files: Record<PhotoId, { readonly wide: string; readonly phone: string }> = {
  cove: { wide: cove, phone: covePhone },
  pier: { wide: pier, phone: pierPhone },
  stars: { wide: stars, phone: starsPhone },
  summit: { wide: summit, phone: summitPhone },
};
export const photoSrc = (id: PhotoId): string => PHOTOS.find((photo) => photo.id === id)!.src;
export const photoSources = (id: PhotoId) => [
  { media: "(max-width: 520px) and (max-resolution: 3dppx)", srcSet: files[id].phone, type: "image/avif" },
  { media: "(max-resolution: 2dppx)", srcSet: files[id].wide, type: "image/avif" },
];

const fetched = new Map<PhotoId, Promise<void>>();
/** Load the photo as a page would show it. Resolves once it can be shown, or can't be loaded. */
export function fetchPhoto(id: PhotoId): Promise<void> {
  const before = fetched.get(id);
  if (before) return before;
  const picture = document.createElement("picture");
  for (const { media, srcSet, type } of photoSources(id)) {
    const source = document.createElement("source");
    source.media = media;
    source.type = type;
    source.srcset = srcSet;
    picture.append(source);
  }
  const image = new Image();
  picture.append(image);
  image.src = photoSrc(id);
  const ready = image.decode().catch(() => {});
  fetched.set(id, ready);
  return ready;
}
