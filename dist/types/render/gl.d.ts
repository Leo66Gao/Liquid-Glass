/**
 * Small WebGL2 helpers shared by the render passes. Every offscreen texture in the renderer is
 * stored "y down": row 0 is the top of what it holds, so CSS coordinates map to texel rows
 * without flipping. Only the default framebuffer (the canvas the placeholders copy from) is
 * bottom-up, and the glass pass accounts for that in its fragment-to-local mapping.
 */
export type GL = WebGL2RenderingContext;
export interface PendingProgram {
    readonly name: string;
    readonly program: WebGLProgram;
    readonly vs: WebGLShader;
    readonly fs: WebGLShader;
}
/** Start compiling and linking a program without blocking on LINK_STATUS. */
export declare function beginProgram(gl: GL, name: string, vertex: string, fragment: string): PendingProgram;
/** Validate a program started with `beginProgram` and release its shader objects. */
export declare function finishProgram(gl: GL, pending: PendingProgram): WebGLProgram;
/**
 * The query that tells whether a link has finished without waiting for it, or null where the
 * driver links synchronously (`KHR_parallel_shader_compile` is missing) and a link can't be
 * watched: there, the first status check after `linkProgram` waits for it.
 */
export declare function completionQuery(gl: GL): number | null;
/**
 * Whether `finishProgram` would return at once: the link is done (or failed), or can't be watched
 * (`query` null), or the context is gone (and every status reads null).
 */
export declare function linkDone(gl: GL, pending: PendingProgram, query: number | null): boolean;
/** Release a pending program that will never be finished (disposed before first use). */
export declare function abortProgram(gl: GL, pending: PendingProgram | null | undefined): void;
export declare function compileProgram(gl: GL, name: string, vertex: string, fragment: string): WebGLProgram;
/** Uniform locations by name, looked up once per program. */
export declare function uniforms<const Names extends readonly string[]>(gl: GL, program: WebGLProgram, names: Names): Record<Names[number], WebGLUniformLocation | null>;
export interface Target {
    readonly texture: WebGLTexture;
    readonly framebuffer: WebGLFramebuffer;
    readonly width: number;
    readonly height: number;
}
/**
 * An RGBA8 texture with a framebuffer, linear filtering and clamped edges, cleared. A context owes
 * a page empty textures, and ANGLE makes one whose first use covers only a part of it so on the
 * CPU: 10 ms on an iPhone for one the size of the screen. Clearing all of it first costs nothing.
 * Leaves the scissor test disabled and nothing bound.
 */
export declare function createTarget(gl: GL, width: number, height: number): Target;
export declare function deleteTarget(gl: GL, target: Target | null | undefined): void;
export declare function setSampling(gl: GL, filter: number): void;
/**
 * A float texture used as a table the shaders read with texelFetch: scroll offsets, clips and
 * surface transforms. Grown by reallocation, so callers re-upload after `ensure` reports growth.
 */
export declare class DataTexture {
    private readonly gl;
    texture: WebGLTexture;
    width: number;
    height: number;
    constructor(gl: GL, width: number);
    /** Upload `data` (RGBA float texels, row-major at `width` texels per row). */
    upload(data: Float32Array, texels: number): void;
    dispose(): void;
}
