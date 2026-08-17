import { useState, type ReactNode } from "react";
import { Check, Copy, MoreHorizontal, ThumbsDown, ThumbsUp } from "lucide-react";
import { CodeBlock } from "./CodeBlock";
import type { Block, Message as Msg } from "@/data/conversations";

function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith("`") && part.endsWith("`") && part.length > 2 ? (
      <code
        key={i}
        className="rounded-[5px] border border-border bg-[var(--code-bg)] px-1.5 py-0.5 font-mono text-[12.5px] text-foreground"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) =>
        b.type === "code" ? (
          <CodeBlock key={i} code={b.value} lang={b.lang} />
        ) : (
          <p key={i} className="mb-3 last:mb-0 text-[14.5px] leading-7 text-foreground/90">
            {inline(b.value)}
          </p>
        ),
      )}
    </>
  );
}

function Actions({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  const base =
    "rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";
  return (
    <div className="mt-3 flex items-center gap-0.5 opacity-70 transition-opacity group-hover:opacity-100">
      <button
        className={base}
        aria-label="Copy response"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          } catch {
            /* ignore */
          }
        }}
      >
        {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
      <button
        className={`${base} ${vote === "up" ? "text-accent" : ""}`}
        aria-label="Good response"
        onClick={() => setVote(vote === "up" ? null : "up")}
      >
        <ThumbsUp className="h-3.5 w-3.5" />
      </button>
      <button
        className={`${base} ${vote === "down" ? "text-accent" : ""}`}
        aria-label="Bad response"
        onClick={() => setVote(vote === "down" ? null : "down")}
      >
        <ThumbsDown className="h-3.5 w-3.5" />
      </button>
      <button className={base} aria-label="More">
        <MoreHorizontal className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export function MessageView({ message, modelName }: { message: Msg; modelName: string }) {
  const plain = message.blocks.map((b) => b.value).join("\n\n");

  if (message.role === "user") {
    return (
      <div className="animate-msg-in flex justify-end">
        <div className="max-w-[86%] rounded-2xl rounded-br-md border border-border bg-card px-4 py-3 sm:max-w-[75%]">
          <Blocks blocks={message.blocks} />
        </div>
      </div>
    );
  }

  return (
    <div className="animate-msg-in group">
      <div className="mb-2 flex items-center gap-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-[6px] border border-accent/40 bg-accent/10 font-mono text-[9px] text-accent">
          FT
        </span>
        <span className="font-mono text-[11px] tracking-[0.1em] text-muted-foreground">
          {modelName.toUpperCase()}
        </span>
      </div>
      <div className="pl-0 sm:pl-7">
        <Blocks blocks={message.blocks} />
        <Actions text={plain} />
      </div>
    </div>
  );
}

export function Typing() {
  return (
    <div className="animate-msg-in flex items-center gap-2 pl-0 sm:pl-7">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-accent"
          style={{ animation: `blink-dot 1.2s ease-in-out ${i * 0.16}s infinite` }}
        />
      ))}
      <span className="font-mono text-[11px] text-muted-foreground">retrieving example…</span>
    </div>
  );
}
