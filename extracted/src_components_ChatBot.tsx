"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { askSkinChatbot } from "@/lib/gemini";

interface Message { id: string; role: "user" | "bot"; text: string; }
const QUICK_QUESTIONS = ["What is eczema?", "How to treat acne?", "What causes psoriasis?", "Is rosacea curable?"];

export default function ChatBot({ language = "English" }: { language?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{
    id: "welcome", role: "bot",
    text: "Hello! I can answer questions about skin conditions like acne, eczema, psoriasis, and more. How can I help you?",
  }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  async function sendMessage(text?: string) {
    const messageText = text || input.trim();
    if (!messageText || loading) return;
    setInput("");
    const userMsg: Message = { id: Date.now().toString(), role: "user", text: messageText };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);
    const history = messages.slice(-6).map(m => ({ role: m.role === "user" ? "User" : "Assistant", text: m.text }));
    const response = await askSkinChatbot(messageText, language, history);
    const botMsg: Message = { id: (Date.now() + 1).toString(), role: "bot", text: response };
    setMessages(prev => [...prev, botMsg]);
    setLoading(false);
  }

  return (
    <>
      <motion.button onClick={() => setIsOpen(!isOpen)} whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full gradient-bg text-2xl shadow-lg transition hover:scale-110 neon-glow">
        {isOpen ? "✕" : "💬"}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1628] shadow-2xl sm:right-6"
            style={{ height: "480px" }}>
            <div className="flex items-center gap-3 border-b border-white/5 bg-gradient-to-r from-cyan-500/10 to-purple-600/10 px-4 py-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full gradient-bg text-base">🤖</div>
              <div>
                <div className="text-sm font-bold">Skin AI Assistant</div>
                <div className="flex items-center gap-1.5 text-xs text-gray-400"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Online</div>
              </div>
              <button onClick={() => setIsOpen(false)} className="ml-auto text-gray-400 hover:text-white">✕</button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map(msg => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${msg.role === "user" ? "gradient-bg text-white" : "bg-white/5 text-gray-200"}`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="flex gap-1.5 rounded-2xl bg-white/5 px-4 py-3">
                    {[0,1,2].map(i => <span key={i} className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />)}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {messages.length <= 2 && (
              <div className="px-3 pb-2 flex flex-wrap gap-1.5">
                {QUICK_QUESTIONS.map(q => (
                  <button key={q} onClick={() => sendMessage(q)}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300 transition hover:border-cyan-400/30 hover:text-cyan-400">{q}</button>
                ))}
              </div>
            )}

            <div className="border-t border-white/5 p-3 flex gap-2">
              <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMessage()}
                placeholder="Ask about skin conditions..." disabled={loading}
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:border-cyan-400/50 focus:outline-none disabled:opacity-50" />
              <button onClick={() => sendMessage()} disabled={loading || !input.trim()}
                className="flex h-10 w-10 items-center justify-center rounded-xl gradient-bg transition hover:opacity-90 disabled:opacity-40 text-sm">→</button>
            </div>
            <p className="pb-2 text-center text-xs text-gray-600">Not medical advice. Always consult a doctor.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

---

