import { useEffect, useRef, useState } from "react";
import { ChevronDown, Github, Info, PanelLeft } from "lucide-react";
import { REPO_URL } from "@/data/conversations";

export const MODELS = [
  { id: "llama", name: "LLaMA 3.2 1B", note: "Fine-tuned" },
  { id: "gpt2", name: "GPT-2 Large", note: "Experiment" },
];

export function Header({
  modelId,
  onModelChange,
  onOpenInfo,
  onToggleSidebar,
}: {
  modelId: string;
  onModelChange: (id: string) => void;
  onOpenInfo: () => void;
  onToggleSidebar: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const model = MODELS.find((m) => m.id === modelId) ?? MODELS[0]!;

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border px-3 sm:px-5">
      <div className="flex min-w-0 items-center gap-2">
        <button
          onClick={onToggleSidebar}
          className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
          aria-label="Open sidebar"
        >
          <PanelLeft className="h-4 w-4" />
        </button>
        <span className="truncate text-sm font-medium tracking-tight text-foreground md:hidden">
          FineTune QA
        </span>
        <span className="hidden truncate font-mono text-[12px] text-muted-foreground md:inline">
          {model.name} · Fine-tuned with LoRA
        </span>
      </div>

      <div className="flex items-center gap-1">
        <div className="relative" ref={ref}>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-[12.5px] text-foreground transition-colors hover:border-border-strong"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="hidden sm:inline">{model.name}</span>
            <span className="sm:hidden">Model</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>
          {open && (
            <div className="animate-msg-in absolute right-0 z-50 mt-2 w-[248px] rounded-xl border border-border bg-popover p-1.5 shadow-[0_24px_60px_-24px_oklch(0_0_0/0.9)]">
              <div className="label-mono px-2.5 py-2">Model</div>
              {MODELS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    onModelChange(m.id);
                    setOpen(false);
                  }}
                  className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-muted"
                >
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                      m.id === modelId ? "bg-accent" : "border border-border-strong"
                    }`}
                  />
                  <span>
                    <span className="block text-[13px] text-foreground">{m.name}</span>
                    <span className="block font-mono text-[11px] text-muted-foreground">
                      {m.note}
                    </span>
                  </span>
                </button>
              ))}
              <p className="border-t border-border px-2.5 pb-1.5 pt-2 text-[11px] leading-relaxed text-muted-foreground">
                UI representation of the fine-tuning experiments. No inference runs here.
              </p>
            </div>
          )}
        </div>

        <button
          onClick={onOpenInfo}
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12.5px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Info className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Project info</span>
        </button>

        <a
          href={REPO_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12.5px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Github className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">GitHub</span>
        </a>
      </div>
    </header>
  );
}
