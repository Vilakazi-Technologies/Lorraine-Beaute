"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { useCatalog } from "@/lib/catalog-context";
import { VILATECH_AI } from "@/lib/brand";
import { useBodyScrollLock } from "@/lib/hooks/use-body-scroll-lock";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { ChatProductSuggestions } from "./chat-product-suggestions";

interface Message {
  role: "user" | "assistant";
  content: string;
  productIds?: string[];
}

export function Chatbot() {
  const { products: catalog } = useCatalog();
  const [open, setOpen] = useState(false);
  const [poweredBy, setPoweredBy] = useState(VILATECH_AI);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        `This is VILATECH SI for Lorraine Beauté. Ask for a formula by concern: marks, pores, dryness, sun, colour. Or ask for a cologne from the fragrance aisle. I only recommend bottles from this shop.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useBodyScrollLock(open);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, history: messages }),
      });

      const data = await res.json();
      if (data.poweredBy) setPoweredBy(data.poweredBy);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          productIds: Array.isArray(data.productIds) ? data.productIds : [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I'm sorry, I'm having trouble connecting right now. Please try again or email hello@lorrainebeauty.com",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const suggestedProducts = useMemo(() => {
    const map = new Map(catalog.map((p) => [p.id, p]));
    return (ids: string[] | undefined) =>
      (ids ?? []).map((id) => map.get(id)).filter(Boolean) as typeof catalog;
  }, [catalog]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
          <button
            type="button"
            className="fixed inset-0 z-[240] bg-black/40"
            aria-label="Close chat overlay"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25 }}
            className="glass-panel fixed inset-x-3 sm:inset-x-auto sm:right-4 bottom-[5.5rem] z-[250] w-auto sm:w-[min(24rem,calc(100%-2rem))] max-w-sm rounded-2xl overflow-hidden flex flex-col"
            style={{ height: "min(520px, 68dvh)" }}
          >
            <div className="bg-accent-dark text-white px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold" />
                <div>
                  <p className="text-sm font-medium">VILATECH SI</p>
                  <p className="text-[10px] text-white/60">{poweredBy}</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-1 hover:bg-white/10 rounded-full transition-colors"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[90%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-accent text-white rounded-br-sm"
                        : "bg-muted text-foreground rounded-bl-sm"
                    }`}
                  >
                    {msg.content}
                  </div>
                  {msg.role === "assistant" && msg.productIds && msg.productIds.length > 0 && (
                    <div className="max-w-[90%] w-full">
                      <ChatProductSuggestions products={suggestedProducts(msg.productIds)} />
                    </div>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-sm">
                    <div className="flex gap-1" aria-label="Assistant is typing">
                      {[0, 150, 300].map((delay) => (
                        <span
                          key={delay}
                          className={`w-2 h-2 bg-muted-foreground/40 rounded-full ${reducedMotion ? "opacity-70" : "animate-bounce"}`}
                          style={reducedMotion ? undefined : { animationDelay: `${delay}ms` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="border-t border-border p-3 flex gap-2 shrink-0">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Ask about products..."
                className="flex-1 bg-muted rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="bg-accent text-white p-2.5 rounded-full hover:bg-accent-dark transition-colors disabled:opacity-50"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
          </>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="glass-fab store-fab fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[230] w-[3.4rem] h-[3.4rem] rounded-[14px] flex items-center justify-center"
        aria-label="Open chat assistant"
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
      </motion.button>
    </>
  );
}
