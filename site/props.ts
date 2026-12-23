export interface Prop {
  readonly name: string;
  readonly type: string;
  readonly required: boolean;
  readonly about: string;
}

/** The exported interfaces named `Glass…Props` in a source file, with each prop's comment. */
export function readProps(source: string): Record<string, Prop[]> {
  const found: Record<string, Prop[]> = {};
  for (const match of source.matchAll(/^export interface (Glass\w+Props)\b/gm)) {
    const body = bodyFrom(source, match.index);
    if (body) found[match[1]!] = members(body);
  }
  return found;
}

/** The text between the interface's own braces: the first ones outside any `<…>`. */
function bodyFrom(source: string, start: number): string | null {
  let angle = 0;
  let open = -1;
  for (let i = start; i < source.length; i += 1) {
    const c = source[i];
    if (open < 0) {
      if (c === "<") angle += 1;
      else if (c === ">") angle -= 1;
      else if (c === "{" && angle === 0) {
        open = i + 1;
        angle = 1;
      }
    } else if (c === "{") angle += 1;
    else if (c === "}" && --angle === 0) return source.slice(open, i);
  }
  return null;
}

function members(body: string): Prop[] {
  const props: Prop[] = [];
  const next = /\s*(?:\/\*\*([\s\S]*?)\*\/)?\s*(?:readonly\s+)?["']?([\w-]+)["']?(\?)?:\s*/y;
  for (let at = 0; ; ) {
    next.lastIndex = at;
    const match = next.exec(body);
    if (!match) return props;
    let depth = 0;
    let end = next.lastIndex;
    for (; end < body.length; end += 1) {
      const c = body[end]!;
      if ("({[<".includes(c)) depth += 1;
      else if (")}]".includes(c) || (c === ">" && body[end - 1] !== "=")) depth -= 1;
      else if (c === ";" && depth === 0) break;
    }
    props.push({
      name: match[2]!,
      type: body.slice(next.lastIndex, end).replace(/\s+/g, " ").replace(/^\| /, "").trim(),
      required: !match[3],
      about: (match[1] ?? "").replace(/^\s*\* ?/gm, " ").replace(/\s+/g, " ").trim(),
    });
    at = end + 1;
  }
}
