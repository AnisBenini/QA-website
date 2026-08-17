import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { Header, MODELS } from "./Header";
import { InfoPanel } from "./InfoPanel";
import { MessageView, Typing } from "./Message";
import {
  conversations,
  matchConversation,
  suggestions,
  type Message,
} from "@/data/conversations";

const FALLBACK: Message = {
  role: "assistant",
  blocks: [
    {
      type: "text",
      value:
        "This showcase uses curated model examples rather than a live inference backend, so this question has no stored answer. Try one of the example prompts from the sidebar to see the kind of code-oriented QA this fine-tuning targets.",
    },
  ],
};

export function ChatApp() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [modelId, setModelId] = useState(MODELS[0]!.id);
  const scrollRef = useRef<HTMLDivElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);

  const modelName = (MODELS.find((m) => m.id === modelId) ?? MODELS[0]!).name;

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, pending]);

  const openConversation = useCallback((id: string) => {
    const c = conversations.find((x) => x.id === id);
    if (!c) return;
    setActiveId(id);
    setMessages(c.messages);
    setPending(false);
    setSidebarOpen(false);
  }, []);

  const newChat = useCallback(() => {
    setActiveId(null);
    setMessages([]);
    setInput("");
    setPending(false);
    setSidebarOpen(false);
    taRef.current?.focus();
  }, []);

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || pending) return;
      const match = matchConversation(text);
      setActiveId(match?.id ?? null);
      setMessages((prev) => [...prev, { role: "user", blocks: [{ type: "text", value: text }] }]);
      setInput("");
      setPending(true);
      const answer = match?.messages.find((m) => m.role === "assistant") ?? FALLBACK;
      window.setTimeout(() => {
        setMessages((prev) => [...prev, answer]);
        setPending(false);
      }, 620);
    },
    [pending],
  );

  const empty = messages.length === 0;

  return (
    <div className="flex h-[100dvh] overflow-hidden bg-background">
      <Sidebar
        activeId={activeId}
        onSelect={openConversation}
        onNew={newChat}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        modelName={modelName}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          modelId={modelId}
          onModelChange={setModelId}
          onOpenInfo={() => setInfoOpen(true)}
          onToggleSidebar={() => setSidebarOpen(true)}
        />

        <main ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
          {empty ? (
            <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-center px-5 py-12">
              <div className="animate-msg-in">
                <span className="label-mono">Fine-tuned QA model</span>
                <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  Ask the model.
                </h1>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                  Explore examples of code-oriented question answering from a fine-tuned language
                  model.
                </p>
              </div>
              <div className="mt-9 grid gap-3 sm:grid-cols-2">
                {suggestions.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => openConversation(s.id)}
                    style={{ animationDelay: `${80 + i * 60}ms` }}
                    className="animate-msg-in group rounded-xl border border-border bg-card p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong"
                  >
                    <span className="label-mono text-accent">{s.category}</span>
                    <span className="mt-2 block text-[14px] leading-relaxed text-foreground/90">
                      {s.prompt}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-8 px-5 py-8">
              {messages.map((m, i) => (
                <MessageView key={i} message={m} modelName={modelName} />
              ))}
              {pending && <Typing />}
            </div>
          )}
        </main>

        <div className="shrink-0 border-t border-border bg-background/80 px-4 pb-4 pt-3 backdrop-blur-xl sm:px-5">
          <form
            className="mx-auto max-w-3xl"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <div className="flex items-end gap-2 rounded-2xl border border-border bg-card px-3 py-2.5 transition-colors focus-within:border-accent/50">
              <textarea
                ref={taRef}
                rows={1}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  const el = e.target;
                  el.style.height = "auto";
                  el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                placeholder="Ask a question about Python, code, or QA…"
                aria-label="Message"
                className="max-h-[180px] min-h-[28px] flex-1 resize-none bg-transparent py-1 text-[14.5px] leading-6 text-foreground outline-none placeholder:text-muted-foreground/80"
              />
              <button
                type="submit"
                disabled={!input.trim() || pending}
                aria-label="Send message"
                className="mb-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-30"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between gap-3 px-1">
              <p className="truncate font-mono text-[11px] text-muted-foreground">
                Interactive project showcase · Curated responses
              </p>
              <p className="hidden shrink-0 font-mono text-[11px] text-muted-foreground sm:block">
                Enter ↵ to send · Shift + Enter for newline
              </p>
            </div>
          </form>
        </div>
      </div>

      <InfoPanel open={infoOpen} onClose={() => setInfoOpen(false)} />
    </div>
  );
}
