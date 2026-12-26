interface Copy {
  readonly canvas: HTMLCanvasElement;
  image: HTMLImageElement | null;
}

/** Frames a new picture takes to get on screen after the worker showed it. */
const FRAMES = 3;

/**
 * Image files of the glass on screen (see `copy` in worker.ts), put up in place of the canvases
 * while the browser has taken the graphics away: canvases are empty then, images are not.
 */
export class Copies {
  private readonly bySurface = new Map<number, Copy>();
  private shown = false;
  private hiding = 0;

  add(surface: number, canvas: HTMLCanvasElement): void {
    this.remove(surface);
    this.bySurface.set(surface, { canvas, image: null });
  }

  keep(surface: number, file: Blob): void {
    const copy = this.bySurface.get(surface);
    if (!copy) return;
    const image = new Image();
    image.src = URL.createObjectURL(file);
    image.decode().then(
      () => {
        if (this.bySurface.get(surface) !== copy || this.shown) return URL.revokeObjectURL(image.src);
        if (copy.image) URL.revokeObjectURL(copy.image.src);
        copy.image = image;
      },
      () => URL.revokeObjectURL(image.src),
    );
  }

  show(): void {
    cancelAnimationFrame(this.hiding);
    this.hiding = 0;
    this.shown = true;
    for (const { canvas, image } of this.bySurface.values()) {
      if (!image) continue;
      canvas.style.background = `url("${image.src}") 0 0 / 100% 100% no-repeat`;
      // The canvas's own picture, if it still has one, would show through.
      canvas.style.objectFit = "none";
      canvas.style.objectPosition = "-99999px 0";
    }
  }

  hide(): void {
    if (!this.shown || this.hiding) return;
    let left = FRAMES;
    const step = () => {
      left -= 1;
      if (left) {
        this.hiding = requestAnimationFrame(step);
        return;
      }
      this.hiding = 0;
      this.shown = false;
      for (const { canvas } of this.bySurface.values()) this.uncover(canvas);
    };
    this.hiding = requestAnimationFrame(step);
  }

  remove(surface: number): void {
    const copy = this.bySurface.get(surface);
    if (!copy) return;
    this.bySurface.delete(surface);
    this.uncover(copy.canvas);
    if (copy.image) URL.revokeObjectURL(copy.image.src);
  }

  clear(): void {
    cancelAnimationFrame(this.hiding);
    this.hiding = 0;
    this.shown = false;
    for (const surface of [...this.bySurface.keys()]) this.remove(surface);
  }

  private uncover(canvas: HTMLCanvasElement): void {
    canvas.style.background = "";
    canvas.style.objectFit = "";
    canvas.style.objectPosition = "";
  }
}
