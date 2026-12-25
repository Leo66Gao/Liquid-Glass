/**
 * What the browser shows through glass while the page scrolls under it (see `ride` in scene.ts):
 * the page behind, blurred and lit as the glass's own picture has it.
 */
import type { Material } from "../protocol";
export declare function liveBackdrop(doc: Document, material: Material): string;
