import { PHOTOS } from "../showcase/photos";

const SIZE = 480;

/** Every tile is a picture of its own, cut from a few photos: a library has no two alike. */
export async function* cut(count: number): AsyncGenerator<string> {
  const sheets = await Promise.all(
    PHOTOS.map(async ({ src }) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      return image;
    }),
  );
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const context = canvas.getContext("2d")!;
  // The same library every time.
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let index = 0; index < count; index += 1) {
    const sheet = sheets[Math.floor(random() * sheets.length)]!;
    const side = Math.min(sheet.naturalWidth, sheet.naturalHeight) * (0.3 + random() * 0.65);
    context.drawImage(sheet, random() * (sheet.naturalWidth - side), random() * (sheet.naturalHeight - side), side, side, 0, 0, SIZE, SIZE);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
    yield blob ? URL.createObjectURL(blob) : "";
  }
}
