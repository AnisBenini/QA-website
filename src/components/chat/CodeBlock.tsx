import { useState } from "react";
import { Check, Copy } from "lucide-react";

const KEYWORDS =
  /\b(def|return|if|elif|else|for|while|in|not|and|or|import|from|as|class|try|except|raise|with|lambda|None|True|False|print|self)\b/g;

type Tok = { t: string; c: string };

function highlight(line: string): Tok[] {
  const out: Tok[] = [];
  let rest = line;
  // comment
  const hashIdx = findComment(rest);
  let comment = "";
  if (hashIdx >= 0) {
    comment = rest.slice(hashIdx);
    rest = rest.slice(0, hashIdx);
  }
  const re = /("""[\s\S]*?"""|"[^"]*"|'[^']*')|(\b\d+(?:\.\d+)?\b)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(rest))) {
    if (m.index > last) pushKeywords(out, rest.slice(last, m.index));
    out.push({ t: m[0], c: m[1] ? "text-[oklch(0.78_0.11_150)]" : "text-[oklch(0.8_0.12_75)]" });
    last = m.index + m[0].length;
  }
  if (last < rest.length) pushKeywords(out, rest.slice(last));
  if (comment) out.push({ t: comment, c: "text-muted-foreground/70 italic" });
  return out;
}

function findComment(s: string) {
  let inS: string | null = null;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inS) {
      if (ch === inS) inS = null;
    } else if (ch === '"' || ch === "'") inS = ch;
    else if (ch === "#") return i;
  }
  return -1;
}

function pushKeywords(out: Tok[], text: string) {
  let last = 0;
  let m: RegExpExecArray | null;
  KEYWORDS.lastIndex = 0;
  while ((m = KEYWORDS.exec(text))) {
    if (m.index > last) out.push({ t: text.slice(last, m.index), c: "" });
    out.push({ t: m[0], c: "text-accent" });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ t: text.slice(last), c: "" });
}

export function CodeBlock({ code, lang = "python" }: { code: string; lang?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <figure className="my-4 overflow-hidden rounded-xl border border-border bg-[var(--code-bg)]">
      <figcaption className="flex items-center justify-between border-b border-border/80 px-3.5 py-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          {lang}
        </span>
        <button
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-accent" /> Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" /> Copy
            </>
          )}
        </button>
      </figcaption>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[12.5px] leading-6">
        <code>
          {code.split("\n").map((line, i) => (
            <div key={i} className="whitespace-pre">
              {line === "" ? " " : highlight(line).map((tk, j) => (
                <span key={j} className={tk.c}>
                  {tk.t}
                </span>
              ))}
            </div>
          ))}
        </code>
      </pre>
    </figure>
  );
}
