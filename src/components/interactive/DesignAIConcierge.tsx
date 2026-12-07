"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bot,
  Globe,
  Send,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  actions?: { label: string; href?: string }[];
  safetyEscalation?: boolean;
}

const SUGGESTED_PROMPTS = [
  "Tell me about BBL recovery",
  "Dr. Lora's Florida license & board certification",
  "How do I prepare for a consultation?",
  "Información en español",
];

export function DesignAIConcierge({ inline = false }: { inline?: boolean }) {
  const [open, setOpen] = useState(inline);
  const [lang, setLang] = useState<"en" | "es">("en");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Welcome to Design AI Concierge. Ask about our 8 verified procedures, consultation preparation, Miami clinic location, or Dr. Fernando J. Lora's verified credentials. Notice: I provide general information only and am not a medical professional.",
      actions: [
        { label: "Explore Procedures", href: "/procedures" },
        { label: "Request Consultation", href: "/consultation" },
      ],
    },
  ]);

  const sendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: query,
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query, lang }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.reply || "Please call (305) 593-0056 for direct clinic assistance.",
          actions: data.quickActions,
          safetyEscalation: Boolean(data.safetyEscalation),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          text: "Connection interrupted. Please contact Design Plastic Surgery directly at (305) 593-0056 or info@designplasticsurgery.com.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const panel = (
    <div
      className={`flex flex-col overflow-hidden rounded-3xl border border-[#9ad1e6]/30 bg-[#070b14]/96 shadow-[0_24px_80px_rgba(0,0,0,0.8)] backdrop-blur-xl ${
        inline ? "h-[540px] w-full" : "h-[520px] w-[min(92vw,410px)]"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#c5cdd9]/15 bg-[#0a1120] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#9ad1e6]/40 bg-[#9ad1e6]/12 text-[#9ad1e6]">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#f4f6f9]">
              Design AI Concierge
            </h3>
            <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#9ad1e6]">
              Informational Guide • Not Medical Advice
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "es" : "en")}
            className="inline-flex items-center gap-1 rounded-full border border-[#c5cdd9]/20 px-2.5 py-1 text-[11px] text-[#c5cdd9] hover:border-[#9ad1e6] hover:text-white"
            title="Switch language"
          >
            <Globe className="h-3 w-3" />
            {lang.toUpperCase()}
          </button>
          {!inline && (
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Design AI Concierge"
              className="rounded-full p-1 text-[#8a95a8] hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Safety Disclaimer Strip */}
      <div className="flex items-center gap-2 border-b border-[#d4c0a1]/20 bg-[#d4c0a1]/8 px-4 py-2 text-[11px] text-[#d4c0a1]">
        <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
        <span>
          General clinic education only. Does not diagnose, prescribe, or replace a licensed physician.
        </span>
      </div>

      {/* Message Stream */}
      <div className="flex-1 space-y-3.5 overflow-y-auto p-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${
              m.role === "user" ? "items-end" : "items-start"
            }`}
          >
            <div
              className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                m.role === "user"
                  ? "bg-[#9ad1e6] font-medium text-[#05070b]"
                  : m.safetyEscalation
                  ? "border border-amber-400/40 bg-amber-950/35 text-amber-100"
                  : "border border-[#c5cdd9]/15 bg-[#0e1729] text-[#e6ecf5]"
              }`}
            >
              {m.text}
            </div>
            {m.actions && m.actions.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {m.actions.map((act) =>
                  act.href ? (
                    <Link
                      key={act.label}
                      href={act.href}
                      className="rounded-full border border-[#9ad1e6]/30 bg-[#9ad1e6]/10 px-3 py-1 text-[11px] text-[#9ad1e6] transition hover:bg-[#9ad1e6] hover:text-[#05070b]"
                    >
                      {act.label}
                    </Link>
                  ) : null
                )}
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="text-xs text-[#8a95a8]">Concierge is reviewing verified clinic data...</div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="flex gap-1.5 overflow-x-auto border-t border-[#c5cdd9]/10 px-4 py-2">
        {SUGGESTED_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => sendMessage(prompt)}
            className="shrink-0 rounded-full border border-[#c5cdd9]/20 bg-[#0a1120] px-3 py-1 text-[11px] text-[#c5cdd9] transition hover:border-[#9ad1e6]/60 hover:text-white"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="flex items-center gap-2 border-t border-[#c5cdd9]/15 bg-[#0a1120] p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            lang === "es"
              ? "Pregunte sobre procedimientos o citas..."
              : "Ask about procedures, recovery, or booking..."
          }
          className="flex-1 rounded-full border border-[#c5cdd9]/20 bg-[#05070b] px-4 py-2 text-xs text-[#f4f6f9] placeholder:text-[#8a95a8]"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={loading || !input.trim()}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#9ad1e6] text-[#05070b] transition hover:bg-white disabled:opacity-40"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );

  if (inline) return panel;

  return (
    <div className="fixed bottom-5 right-5 z-[60]">
      {open ? (
        panel
      ) : (
        <button
          type="button"
          onClick={() => {
            fetch("/api/analytics", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ kind: "cta_click", key: "ai_concierge_open" }),
            }).catch(() => {});
            setOpen(true);
          }}
          className="group flex items-center gap-2.5 rounded-full border border-[#9ad1e6]/45 bg-[#0a1120]/92 px-5 py-3 text-xs font-medium text-[#f4f6f9] shadow-[0_12px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl transition hover:border-[#9ad1e6] hover:bg-[#101c34]"
        >
          <Sparkles className="h-4 w-4 text-[#9ad1e6] transition group-hover:rotate-12" />
          <span>Design AI Concierge</span>
        </button>
      )}
    </div>
  );
}
