import { createFileRoute } from "@tanstack/react-router";
import { ChatApp } from "@/components/chat/ChatApp";

const title = "FineTune QA — Fine-tuned code QA model showcase | Anis BENINI";
const description =
  "An interactive showcase interface for a fine-tuning project: LLaMA 3.2 1B and GPT-2 Large adapted to a code-oriented QA dataset with LoRA and QLoRA. Curated example responses.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <ChatApp />;
}
