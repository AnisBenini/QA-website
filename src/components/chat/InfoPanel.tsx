import { ArrowUpRight, X } from "lucide-react";
import { REPO_URL } from "@/data/conversations";

const rows: [string, string[]][] = [
  ["Dataset", ["Glaive Code Assistant"]],
  ["Task", ["Question answering / code-oriented instruction following"]],
  ["Models", ["LLaMA 3.2 1B", "GPT-2 Large"]],
  ["Fine-tuning", ["LoRA", "QLoRA"]],
  ["Framework", ["PyTorch", "Hugging Face Transformers"]],
  [
    "Purpose",
    [
      "Explore how pretrained language models can be adapted to specialised QA / instruction datasets.",
    ],
  ],
];

export function InfoPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-background/70 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        role="dialog"
        aria-label="About the project"
        className={`absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto rounded-t-2xl border border-border bg-surface transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:inset-y-0 sm:left-auto sm:right-0 sm:w-[420px] sm:max-h-none sm:rounded-none sm:rounded-l-2xl ${
          open ? "translate-y-0 sm:translate-x-0" : "translate-y-full sm:translate-y-0 sm:translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-sm font-medium text-foreground">About the project</h2>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 px-5 py-5">
          {rows.map(([label, values]) => (
            <div key={label}>
              <div className="label-mono">{label}</div>
              <ul className="mt-1.5 space-y-1">
                {values.map((v) => (
                  <li key={v} className="text-[14px] leading-relaxed text-foreground/90">
                    {v}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="rounded-lg border border-border bg-card p-3 text-[12.5px] leading-relaxed text-muted-foreground">
            This site is an interactive showcase. Responses shown are curated examples of the kind of
            answers the fine-tuning targets — no model runs in the browser.
          </div>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2.5 text-[13px] text-foreground transition-colors hover:border-border-strong"
          >
            View full project <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
          </a>
        </div>
      </div>
    </div>
  );
}
