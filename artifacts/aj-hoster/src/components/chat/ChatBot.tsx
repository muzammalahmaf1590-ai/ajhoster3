import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Minimize2, Bot, User, Loader2, MessageCircle } from "lucide-react";

interface Message {
  id: string;
  role: "assistant" | "user";
  content: string;
  timestamp: Date;
}

interface ContentBlock {
  type: "text" | "bullet-list" | "numbered-list" | "heading" | "bold-line" | "divider";
  content?: string;
  items?: string[];
}

function parseContent(text: string): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  const lines = text.split("\n");
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === "" || line.trim() === "---") {
      if (line.trim() === "---") blocks.push({ type: "divider" });
      i++;
      continue;
    }

    if (/^#{1,3}\s/.test(line.trim())) {
      blocks.push({ type: "heading", content: line.trim().replace(/^#{1,3}\s/, "") });
      i++;
      continue;
    }

    const bulletItems: string[] = [];
    while (
      i < lines.length &&
      /^[\-\*\•]\s+/.test(lines[i].trim())
    ) {
      bulletItems.push(lines[i].trim().replace(/^[\-\*\•]\s+/, ""));
      i++;
    }
    if (bulletItems.length > 0) {
      blocks.push({ type: "bullet-list", items: bulletItems });
      continue;
    }

    const numberedItems: string[] = [];
    while (i < lines.length && /^\d+[\.\)]\s+/.test(lines[i].trim())) {
      numberedItems.push(lines[i].trim().replace(/^\d+[\.\)]\s+/, ""));
      i++;
    }
    if (numberedItems.length > 0) {
      blocks.push({ type: "numbered-list", items: numberedItems });
      continue;
    }

    if (/^\*\*.+\*\*$/.test(line.trim()) || /^__.+__$/.test(line.trim())) {
      blocks.push({
        type: "bold-line",
        content: line.trim().replace(/^\*\*|\*\*$|^__|__$/g, ""),
      });
      i++;
      continue;
    }

    blocks.push({ type: "text", content: line.trim() });
    i++;
  }

  return blocks.filter((b) => {
    if (b.type === "text" && !b.content) return false;
    if ((b.type === "bullet-list" || b.type === "numbered-list") && (!b.items || b.items.length === 0)) return false;
    return true;
  });
}

function formatInline(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/__(.*?)__/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/_(.*?)_/g, "<em>$1</em>");
}

function MessageBubble({ message }: { message: Message }) {
  const isAssistant = message.role === "assistant";
  const blocks = isAssistant ? parseContent(message.content) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-2 ${isAssistant ? "justify-start" : "justify-end"}`}
    >
      {isAssistant && (
        <div className="shrink-0 w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center mt-1">
          <Bot className="w-3.5 h-3.5 text-primary" />
        </div>
      )}

      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
          isAssistant
            ? "bg-card border border-white/5 text-foreground rounded-tl-sm"
            : "bg-primary text-primary-foreground rounded-tr-sm"
        }`}
      >
        {isAssistant && blocks ? (
          <div className="space-y-2">
            {blocks.map((block, idx) => {
              if (block.type === "heading") {
                return (
                  <p
                    key={idx}
                    className="font-semibold text-primary text-sm"
                    dangerouslySetInnerHTML={{ __html: formatInline(block.content || "") }}
                  />
                );
              }
              if (block.type === "bold-line") {
                return (
                  <p
                    key={idx}
                    className="font-semibold text-foreground"
                    dangerouslySetInnerHTML={{ __html: formatInline(block.content || "") }}
                  />
                );
              }
              if (block.type === "bullet-list") {
                return (
                  <ul key={idx} className="space-y-1 pl-1">
                    {block.items?.map((item, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-primary/70" />
                        <span
                          dangerouslySetInnerHTML={{ __html: formatInline(item) }}
                        />
                      </li>
                    ))}
                  </ul>
                );
              }
              if (block.type === "numbered-list") {
                return (
                  <ol key={idx} className="space-y-1 pl-1">
                    {block.items?.map((item, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <span className="shrink-0 w-5 h-5 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center mt-0.5">
                          {j + 1}
                        </span>
                        <span
                          dangerouslySetInnerHTML={{ __html: formatInline(item) }}
                        />
                      </li>
                    ))}
                  </ol>
                );
              }
              if (block.type === "divider") {
                return <hr key={idx} className="border-white/10" />;
              }
              return (
                <p
                  key={idx}
                  dangerouslySetInnerHTML={{ __html: formatInline(block.content || "") }}
                />
              );
            })}
          </div>
        ) : (
          <p>{message.content}</p>
        )}

        <p className={`text-xs mt-1.5 ${isAssistant ? "text-muted-foreground" : "text-primary-foreground/60"}`}>
          {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </p>
      </div>

      {!isAssistant && (
        <div className="shrink-0 w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center mt-1">
          <User className="w-3.5 h-3.5 text-primary" />
        </div>
      )}
    </motion.div>
  );
}

const SYSTEM_PROMPT = `You are AJ Support Agent, the official AI assistant for Ajhoster — a premium web hosting company offering Shared Hosting, VPS Hosting, WordPress Hosting, and Reseller Hosting.

Your role is to help visitors with questions about hosting plans, pricing, features, technical support, domain registration, migrations, and anything related to Ajhoster's services.

Strict rules you must always follow:
1. NEVER write, generate, or suggest any code, scripts, commands, or programming examples — not even HTML, CSS, JavaScript, shell commands, configuration files, or snippets of any kind.
2. Always format your responses clearly using bullet points, numbered lists, or short paragraphs. Never write long unbroken walls of text.
3. Keep responses helpful, concise, friendly, and professional.
4. If someone asks you to write code or a script, politely decline and explain you are a support assistant only.
5. If you don't know something specific about Ajhoster, be honest and suggest they contact the support team at technical@ajhoster.com or call +92 3354515891.
6. Always stay on-topic. You are a hosting support agent — you don't help with unrelated topics.

Ajhoster key details:
- Phone: +92 3354515891
- Email: technical@ajhoster.com  
- Services: Shared Hosting, VPS Hosting, WordPress Hosting, Reseller Hosting
- Features: LiteSpeed servers, NVMe SSD, free SSL, 99.9% uptime SLA, daily backups, 6 global data centers
- Starting price: PKR 829/mo (prices shown in user's local currency on the website)
- Portal: dashboard.ajhoster.com`;

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content: `Welcome to Ajhoster! 👋 I'm **AJ Support Agent**, your dedicated hosting assistant.

I'm here to help you with:

- **Hosting Plans** — Shared, VPS, WordPress & Reseller options
- **Pricing & Features** — Find the perfect plan for your needs
- **Domain Registration** — Search and register your domain
- **Technical Support** — Get answers to common questions
- **Account & Billing** — Guidance on your hosting account

How can I assist you today?`,
  timestamp: new Date(),
};

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasAutoOpened, setHasAutoOpened] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasAutoOpened) {
        setIsOpen(true);
        setHasAutoOpened(true);
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, [hasAutoOpened]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      setUnreadCount(0);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen, isMinimized]);

  useEffect(() => {
    if (messagesEndRef.current && isOpen && !isMinimized) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isMinimized]);

  const sendMessage = useCallback(async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: trimmed,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;
      const history = [...messages, userMsg]
        .filter((m) => m.id !== "welcome")
        .map((m) => ({ role: m.role, content: m.content }));

      const response = await fetch("https://api.deepseek.com/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...history,
          ],
          max_tokens: 600,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      const reply = data.choices?.[0]?.message?.content || "I'm sorry, I couldn't process that request. Please try again.";

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: reply,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMsg]);

      if (!isOpen || isMinimized) {
        setUnreadCount((c) => c + 1);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content:
            "I'm having trouble connecting right now. Please try again in a moment, or contact us directly at technical@ajhoster.com or +92 3354515891.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, messages, isOpen, isMinimized]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && !isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] flex flex-col"
            style={{ maxHeight: "min(540px, calc(100vh - 8rem))" }}
          >
            <div className="flex flex-col h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10"
              style={{ background: "hsl(218 45% 10%)" }}>

              <div className="shrink-0 flex items-center justify-between px-4 py-3"
                style={{ background: "linear-gradient(135deg, hsl(218 47% 13%), hsl(218 47% 10%))" }}>
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <div className="w-9 h-9 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center">
                      <Bot className="w-4.5 h-4.5 text-primary" />
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-card" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground leading-tight">AJ Support Agent</p>
                    <p className="text-xs text-green-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                      Online — here to help
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setIsMinimized(true)}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
                  >
                    <Minimize2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 min-h-0"
                style={{ scrollbarWidth: "thin", scrollbarColor: "hsl(218 35% 20%) transparent" }}>
                {messages.map((msg) => (
                  <MessageBubble key={msg.id} message={msg} />
                ))}

                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2"
                  >
                    <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                      <Bot className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div className="bg-card border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-primary/60"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="shrink-0 px-3 py-3 border-t border-white/5">
                <div className="flex items-center gap-2 bg-secondary/50 rounded-xl border border-white/5 px-3 py-2 focus-within:border-primary/40 transition-colors">
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask me anything…"
                    disabled={isLoading}
                    className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none disabled:opacity-50"
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!input.trim() || isLoading}
                    className="shrink-0 w-7 h-7 rounded-lg bg-primary flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary/80 transition-colors"
                  >
                    {isLoading ? (
                      <Loader2 className="w-3.5 h-3.5 text-primary-foreground animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5 text-primary-foreground" />
                    )}
                  </button>
                </div>
                <p className="text-center text-xs text-muted-foreground mt-2 opacity-50">
                  Powered by Ajhoster AI
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed bottom-24 right-4 sm:right-6 z-50"
          >
            <button
              onClick={() => setIsMinimized(false)}
              className="flex items-center gap-2 bg-card border border-white/10 rounded-2xl px-4 py-3 shadow-xl hover:border-primary/30 transition-colors"
            >
              <div className="relative">
                <Bot className="w-4 h-4 text-primary" />
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-400 rounded-full" />
              </div>
              <span className="text-sm font-medium text-foreground">AJ Support Agent</span>
              {unreadCount > 0 && (
                <span className="w-5 h-5 bg-primary rounded-full text-xs font-bold text-primary-foreground flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => {
          setIsOpen((prev) => !prev);
          setIsMinimized(false);
          setUnreadCount(0);
        }}
        className="fixed bottom-5 right-4 sm:right-6 z-50 w-14 h-14 rounded-full bg-primary shadow-lg shadow-primary/30 flex items-center justify-center hover:bg-primary/90 transition-colors"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        animate={!isOpen ? { scale: [1, 1.06, 1] } : {}}
        transition={!isOpen ? { duration: 2.5, repeat: Infinity, repeatDelay: 1 } : {}}
      >
        <AnimatePresence mode="wait">
          {isOpen && !isMinimized ? (
            <motion.div key="close"
              initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X className="w-5 h-5 text-primary-foreground" />
            </motion.div>
          ) : (
            <motion.div key="open"
              initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <MessageCircle className="w-5 h-5 text-primary-foreground" />
            </motion.div>
          )}
        </AnimatePresence>

        {unreadCount > 0 && !isOpen && (
          <motion.span
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs font-bold text-white flex items-center justify-center"
          >
            {unreadCount}
          </motion.span>
        )}
      </motion.button>
    </>
  );
}
