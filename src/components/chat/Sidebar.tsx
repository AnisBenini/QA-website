import { MessageSquare, Plus, X } from "lucide-react";
import { conversations } from "@/data/conversations";

export function Sidebar({
  activeId,
  onSelect,
  onNew,
  open,
  onClose,
  modelName,
}: {
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  open: boolean;
  onClose: () => void;
  modelName: string;
}) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-background/70 backdrop-blur-sm md:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[268px] flex-col border-r border-border bg-surface transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:static md:z-auto md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Conversations"
      >
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />
            <span className="text-sm font-medium tracking-tight text-foreground">Know-It ALL</span>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground md:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-3">
          <button
            onClick={onNew}
            className="flex w-full items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-[13px] text-foreground transition-colors hover:border-border-strong hover:bg-muted"
          >
            <Plus className="h-3.5 w-3.5 text-accent" />
            New conversation
          </button>
        </div>

        <div className="mt-6 min-h-0 flex-1 overflow-y-auto px-3">
          <div className="label-mono px-2 pb-2">Recent</div>
          <ul className="space-y-0.5">
            {conversations.map((c) => {
              const active = c.id === activeId;
              return (
                <li key={c.id}>
                  <button
                    onClick={() => onSelect(c.id)}
                    className={`group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors ${
                      active
                        ? "bg-card text-foreground"
                        : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                    }`}
                  >
                    <MessageSquare
                      className={`h-3.5 w-3.5 shrink-0 ${active ? "text-accent" : "text-muted-foreground/70"}`}
                    />
                    <span className="truncate">{c.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="border-t border-border p-3">
          <div className="rounded-lg border border-border bg-card p-3">
            <div className="label-mono">Model</div>
            <div className="mt-1.5 text-[13px] text-foreground">{modelName}</div>
            <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">
              Fine-tuned · LoRA
            </div>
          </div>
          <div className="mt-2 rounded-lg border border-border bg-card p-3">
            <div className="label-mono">Project</div>
            <div className="mt-1.5 text-[13px] text-foreground">Glaive Code Assistant</div>
            <div className="mt-0.5 font-mono text-[11px] text-muted-foreground">
              Code-oriented QA dataset
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
