import { useState } from "react";

const tokens =
  /(\/\/.*|\/\*[\s\S]*?\*\/)|("[^"]*"|`[^`]*`)|\b(import|from|export|default|function|const|return|if|type)\b|(<\/?[A-Z]\w*|<\/?[a-z]+\b)/g;
const kinds = [null, "note", "text", "word", "tag"] as const;

/** A block of code with light coloring and a copy button. */
export function Code({ children, label = "Code" }: { children: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const code = children.trim();
  const parts = [];
  let last = 0;
  for (const match of code.matchAll(tokens)) {
    const kind = kinds[match.slice(1).findIndex((group) => group !== undefined) + 1];
    parts.push(code.slice(last, match.index), <span key={match.index} className={kind ?? undefined}>{match[0]}</span>);
    last = match.index + match[0].length;
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Without permission the code can still be selected.
    }
  };
  return (
    <div className="code">
      <pre tabIndex={0} aria-label={label}><code>{parts}{code.slice(last)}</code></pre>
      <button type="button" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy"}</button>
    </div>
  );
}

/** Text with `code` in backticks. */
export function Text({ children }: { children: string }) {
  return children.split("`").map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part));
}
