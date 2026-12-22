"use client";

import {
  RotateCcwIcon,
  SendHorizontalIcon,
  SparklesIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeExternalLinks from "rehype-external-links";
import remarkGfm from "remark-gfm";

import { NikhilMark } from "@/components/nikhil-mark";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tag } from "@/components/ui/tag";
import { Prose } from "@/components/ui/typography";
import { externalLinkOptions } from "@/lib/external-link-options";
import { cn } from "@/lib/utils";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const STARTER_PROMPTS = [
  "Tell me about Sentinel RAG",
  "What projects has Nikhil built?",
  "What is Nikhil's tech stack?",
  "How can I contact Nikhil?",
];

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm **Mathuriya AI** — ask me about Nikhil's projects, tech stack, experience, or how to reach him.",
};

export function MathuriyaAI() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<"demo" | "live">("demo");
  const bottomRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(0);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener("mathuriya-ai:open", handleOpen);
    return () => window.removeEventListener("mathuriya-ai:open", handleOpen);
  }, []);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  async function sendQuestion(questionText: string) {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    nextIdRef.current += 1;
    const userMsg: ChatMessage = {
      id: `user-${nextIdRef.current}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextMessages
            .filter((m) => m.id !== "welcome")
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        mode?: "demo" | "live";
        error?: string;
      };

      if (data.mode) {
        setMode(data.mode);
      }

      nextIdRef.current += 1;
      const assistantId = `assistant-${nextIdRef.current}`;
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: "assistant",
          content:
            data.reply ||
            data.error ||
            "Sorry, I could not generate a response right now.",
        },
      ]);
    } catch {
      nextIdRef.current += 1;
      const errorId = `error-${nextIdRef.current}`;
      setMessages((prev) => [
        ...prev,
        {
          id: errorId,
          role: "assistant",
          content: "Network error while contacting Mathuriya AI.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleReset() {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
  }

  return (
    <>
      <Button
        type="button"
        variant="secondary"
        onClick={() => setOpen(true)}
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] left-4 z-50 h-10 gap-2 rounded-full border border-edge bg-background/95 px-4 shadow-sm backdrop-blur-sm hover:bg-accent lg:bottom-8 lg:left-8"
      >
        <SparklesIcon className="size-4" />
        <span className="font-mono text-xs font-medium">Mathuriya AI</span>
      </Button>

      {open && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="flex max-h-[85vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-lg">
        <DialogHeader className="flex-row items-center justify-between border-b border-edge px-4 py-3 pr-11 text-left">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-lg border border-edge bg-muted">
              <NikhilMark className="h-3.5 w-auto" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <DialogTitle className="text-sm font-semibold">
                  Mathuriya AI
                </DialogTitle>
                <Tag className="text-[11px]">
                  {mode === "live" ? "Groq" : "Assistant"}
                </Tag>
              </div>
              <DialogDescription className="text-xs">
                Ask questions about Nikhil&apos;s portfolio
              </DialogDescription>
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8"
            onClick={handleReset}
            title="Reset conversation"
          >
            <RotateCcwIcon className="size-3.5" />
            <span className="sr-only">Reset conversation</span>
          </Button>
        </DialogHeader>

        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "border border-edge bg-muted/50 text-foreground"
                )}
              >
                {msg.role === "user" ? (
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                ) : (
                  <Prose className="prose-sm max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0.5">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      rehypePlugins={[
                        [rehypeExternalLinks, externalLinkOptions],
                      ]}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  </Prose>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="rounded-xl border border-edge bg-muted/50 px-3.5 py-2 font-mono text-xs text-muted-foreground">
                Thinking...
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-edge bg-muted/25 px-4 py-2.5">
          {STARTER_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={isLoading}
              onClick={() => sendQuestion(prompt)}
              className="rounded-full border border-edge bg-background px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form
          className="flex items-center gap-2 border-t border-edge p-3"
          onSubmit={(e) => {
            e.preventDefault();
            void sendQuestion(input);
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Sentinel RAG, stack, contact..."
            maxLength={500}
            className="h-9 flex-1 rounded-lg border border-edge bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
          />
          <Button
            type="submit"
            size="icon"
            disabled={isLoading || !input.trim()}
            aria-label="Send message"
          >
            <SendHorizontalIcon className="size-4" />
          </Button>
        </form>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
