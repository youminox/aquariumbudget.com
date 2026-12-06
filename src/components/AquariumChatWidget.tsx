"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/site";
import { detectUserAmazonRegion } from "@/lib/amazon";

interface RecommendedArticle {
  slug: string;
  title: string;
  category: string;
  category_name?: string;
  url: string;
}

interface RecommendedProduct {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  urlUS: string;
  urlES?: string;
}

interface ChatMsg {
  id: string;
  role: "user" | "assistant";
  text: string;
  options?: string[];
  articles?: RecommendedArticle[];
  products?: RecommendedProduct[];
}

const DEFAULT_WELCOME =
  "Hi! I'm the AquariumBudget AI Advisor. Ask me about freshwater tank setup costs, monthly electricity & supply budgets, gallon-by-gallon gear comparisons, or the best filters, heaters, LED lights, and test kits.";

const INITIAL_CHIPS = [
  "20-gallon vs 40-gallon first-year cost?",
  "How much electricity does a 55-gal heater use?",
  "Best low-cost filter & test kit for beginners",
  "Monthly food & water conditioner budget",
];

export default function AquariumChatWidget() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("web");
  const [region, setRegion] = useState<"US" | "ES">("US");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    let vid = window.localStorage.getItem("ab_visitor_id");
    if (!vid) {
      vid = `ab_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
      window.localStorage.setItem("ab_visitor_id", vid);
    }
    setVisitorId(vid);
    const savedSid = window.localStorage.getItem("ab_chat_session_id");
    if (savedSid) setSessionId(savedSid);

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((cfg) => {
        if (cfg.is_enabled === false) setEnabled(false);
        setMessages([
          {
            id: "welcome",
            role: "assistant",
            text: cfg.welcome_message || DEFAULT_WELCOME,
            options: INITIAL_CHIPS,
          },
        ]);
      })
      .catch(() => {
        setMessages([
          {
            id: "welcome",
            role: "assistant",
            text: DEFAULT_WELCOME,
            options: INITIAL_CHIPS,
          },
        ]);
      });
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      setOpen(true);
      const detail = (e as CustomEvent<{ prompt?: string }>).detail;
      if (detail?.prompt) {
        sendMessage(detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, handler);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId, visitorId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const userMsg: ChatMsg = {
      id: `u_${Date.now()}`,
      role: "user",
      text: clean,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: clean,
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          history: nextHistory
            .filter((m) => m.id !== "welcome")
            .slice(-6)
            .map((m) => ({ role: m.role, content: m.text })),
        }),
      });
      const data = await res.json();
      if (data.session_id && data.session_id !== sessionId) {
        setSessionId(data.session_id);
        window.localStorage.setItem("ab_chat_session_id", data.session_id);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: "assistant",
          text:
            data.reply ||
            data.error ||
            "Sorry, I could not process that right now. Please try again.",
          articles: data.articles || [],
          products: data.products || [],
          options: data.options || [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: "assistant",
          text: "Connection error. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  if (!enabled) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div
          role="dialog"
          aria-label="AquariumBudget AI Chat Advisor"
          className="mb-3 flex h-[520px] w-[min(92vw,390px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between bg-gradient-to-r from-[#0b2538] to-[#0077b6] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-base">
                🐠
              </span>
              <div>
                <p className="text-sm font-extrabold leading-tight">AquariumBudget AI</p>
                <p className="text-[11px] text-sky-100">Freshwater Cost & Gear Advisor</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg px-2 py-1 text-sm font-bold text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto bg-slate-50 p-3.5 space-y-3" data-lenis-prevent>
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#0077b6] text-white rounded-br-sm"
                      : "bg-white text-slate-800 border border-slate-200 rounded-bl-sm shadow-2xs"
                  }`}
                >
                  {m.text}
                </div>

                {m.articles && m.articles.length > 0 && (
                  <div className="mt-2 w-[88%] space-y-1.5">
                    {m.articles.map((art) => (
                      <Link
                        key={art.slug}
                        href={`/${art.category}/${art.slug}`}
                        className="block rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-bold text-sky-900 hover:bg-sky-50 transition"
                      >
                        📖 {art.title}
                      </Link>
                    ))}
                  </div>
                )}

                {m.products && m.products.length > 0 && (
                  <div className="mt-2 w-[88%] space-y-1.5">
                    {m.products.map((prod) => (
                      <a
                        key={prod.id}
                        href={region === "ES" && prod.urlES ? prod.urlES : prod.urlUS}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="block rounded-xl border border-amber-300 bg-amber-50/70 px-3 py-2 text-xs hover:bg-amber-100/80 transition"
                      >
                        <span className="font-extrabold text-amber-900">{prod.badge}: </span>
                        <span className="font-semibold text-slate-900">{prod.title} →</span>
                      </a>
                    ))}
                  </div>
                )}

                {m.options && m.options.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                    {m.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-full border border-sky-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-sky-900 hover:bg-sky-50 cursor-pointer transition"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-start">
                <div className="rounded-2xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-500">
                  Calculating aquarium budget...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about tank costs, heaters, filters..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#0077b6] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#005f92] disabled:opacity-50 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open AquariumBudget AI Advisor"
        className="flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0b2538] to-[#0077b6] px-5 py-3.5 text-sm font-extrabold text-white shadow-xl hover:scale-[1.03] transition cursor-pointer"
      >
        <span className="text-lg" aria-hidden="true">💬</span>
        <span>{open ? "Close Chat" : "Aquarium Budget AI"}</span>
      </button>
    </div>
  );
}
