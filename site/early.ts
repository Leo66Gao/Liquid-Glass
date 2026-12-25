/** What the visitor did on the still page before the code ran (see still.js). */
interface Early {
  readonly values: Record<string, number>;
  /** Buttons pressed, by their place in the page. */
  readonly clicks: { readonly index: number; readonly text: string }[];
  /** Settles once no finger is on a control. */
  readonly free: () => Promise<void>;
  readonly stop: () => void;
}

const before = (globalThis as { earlyInput?: Early }).earlyInput;

/** What a slider was set to on the still page. */
export const early = (name: string, otherwise: number): number => before?.values[name] ?? otherwise;

/** Take over from the still page: not from under a finger, and then press what was pressed there. */
export async function takeOver(render: () => void): Promise<void> {
  await before?.free();
  before?.stop();
  render();
  if (!before?.clicks.length) return;
  setTimeout(() => {
    const buttons = document.querySelectorAll<HTMLElement>("main button");
    for (const { index, text } of before.clicks) if (buttons[index]?.textContent === text) buttons[index].click();
  }, 60);
}
