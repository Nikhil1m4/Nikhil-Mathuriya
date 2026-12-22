import { NextResponse } from "next/server";

import {
  answerFromPortfolio,
  buildPortfolioSystemPrompt,
} from "@/lib/mathuriya-ai";

type ChatRequestBody = {
  message?: unknown;
  history?: Array<{ role?: string; content?: string }>;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequestBody;
    const message =
      typeof body.message === "string" ? body.message.trim().slice(0, 500) : "";

    if (!message) {
      return NextResponse.json(
        { error: "Please enter a question." },
        { status: 400 }
      );
    }

    const groqApiKey = process.env.GROQ_API_KEY;

    if (groqApiKey) {
      try {
        const recentHistory = Array.isArray(body.history)
          ? body.history
              .slice(-6)
              .filter(
                (item): item is { role: "user" | "assistant"; content: string } =>
                  (item.role === "user" || item.role === "assistant") &&
                  typeof item.content === "string" &&
                  item.content.trim().length > 0
              )
              .map((item) => ({
                role: item.role,
                content: item.content.slice(0, 600),
              }))
          : [];

        const res = await fetch(
          "https://api.groq.com/openai/v1/chat/completions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${groqApiKey}`,
            },
            body: JSON.stringify({
              model: "llama-3.3-70b-versatile",
              temperature: 0.3,
              max_tokens: 400,
              messages: [
                { role: "system", content: buildPortfolioSystemPrompt() },
                ...recentHistory,
                { role: "user", content: message },
              ],
            }),
          }
        );

        if (res.ok) {
          const data = (await res.json()) as {
            choices?: Array<{ message?: { content?: string } }>;
          };
          const reply = data.choices?.[0]?.message?.content?.trim();
          if (reply) {
            return NextResponse.json({ reply, mode: "live" as const });
          }
        }
      } catch {
        // Fallback to local portfolio responder.
      }
    }

    const reply = answerFromPortfolio(message);
    return NextResponse.json({ reply, mode: "demo" as const });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
