import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import { chatbotQuickReplies, chatbotResponses } from "@/data/data";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "bot";
  text: string;
}

const findResponse = (input: string): string => {
  const lower = input.toLowerCase();
  for (const [key, value] of Object.entries(chatbotResponses)) {
    if (key !== "default" && lower.includes(key)) return value;
  }
  return chatbotResponses.default;
};

/* ── Word-by-word typing with realistic variable speed ── */
const TypingMessage = ({
  text,
  onComplete,
  onWord,
}: {
  text: string;
  onComplete: () => void;
  onWord: () => void;        // called after every new word → triggers scroll
}) => {
  const [displayed, setDisplayed] = useState("");
  const words = text.split(" ");

  useEffect(() => {
    let i = 0;
    const tick = () => {
      i++;
      setDisplayed(words.slice(0, i).join(" "));
      onWord();                // scroll after each word appears
      if (i >= words.length) {
        onComplete();
        return;
      }
      const word = words[i - 1];
      const delay = /[.,!?]$/.test(word) ? 120 + Math.random() * 80 : 45 + Math.random() * 40;
      setTimeout(tick, delay);
    };
    const t = setTimeout(tick, 40);
    return () => clearTimeout(t);
  }, [text]); // eslint-disable-line react-hooks/exhaustive-deps

  return <BotBubble text={displayed} />;
};

/* ── Bot bubble with inline markdown link support ── */
const BotBubble = ({ text }: { text: string }) => {
  const rendered = text.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer" class="underline text-primary font-medium">$1</a>'
  );
  return (
    <div className="max-w-[82%] px-3 py-2.5 rounded-2xl rounded-bl-sm bg-secondary text-secondary-foreground text-sm leading-relaxed shadow-sm">
      <span dangerouslySetInnerHTML={{ __html: rendered }} />
    </div>
  );
};

/* ── Animated three-dot typing indicator ── */
const TypingDots = () => (
  <div className="flex justify-start">
    <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-secondary shadow-sm flex items-center gap-1.5">
      {[0, 150, 300].map((delay, i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-muted-foreground/60 animate-bounce"
          style={{ animationDelay: `${delay}ms`, animationDuration: "1s" }}
        />
      ))}
    </div>
  </div>
);

/* ══════════════════════════════════════════════════
   Main Component
══════════════════════════════════════════════════ */
const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hello! Welcome to ZiptoCode Tech Solution. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [typingIndex, setTypingIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () =>
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });

  /* Auto-scroll on new messages / typing indicator */
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  /* Focus input when chat opens */
  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 300);
  }, [isOpen]);

  const sendMessage = (text: string) => {
    if (!text.trim() || isTyping) return;
    const userMsg: Message = { role: "user", text: text.trim() };
    const response = findResponse(text);
    const nextIndex = messages.length + 1; // index of the incoming bot msg

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setTypingIndex(null); // show dots first

    const thinkDelay = 600 + Math.random() * 400; // 0.6–1 s "thinking"
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: response }]);
      setTypingIndex(nextIndex); // trigger word-by-word on that message
      setIsTyping(false);
    }, thinkDelay);
  };

  const handleQuickReply = (reply: string) => sendMessage(reply);

  /* ─── Truncate quick reply labels to ~20 chars ─── */
  const truncate = (s: string, max = 20) =>
    s.length > max ? s.slice(0, max - 1) + "…" : s;

  return (
    <>
      {/* ── Toggle FAB ── */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full gradient-primary text-primary-foreground shadow-primary flex items-center justify-center hover:opacity-90 active:scale-95 transition-all"
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isOpen ? "close" : "open"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="flex items-center justify-center"
          >
            {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
          </motion.span>
        </AnimatePresence>
      </button>

      {/* ── Chat Window ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            className="
              fixed z-50 flex flex-col overflow-hidden
              bg-card border border-border shadow-2xl rounded-2xl

              /* Mobile: fluid width, fixed height */
              bottom-24 right-3 left-3
              h-[480px]

              /* sm ≥ 640px: fixed card */
              sm:left-auto sm:right-6 sm:w-[360px] sm:h-[520px]
            "
          >
            {/* Header */}
            <div className="gradient-primary px-4 py-3 flex items-center gap-3 shrink-0">
              <div className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-primary-foreground font-heading font-semibold text-sm truncate">
                  ZiptoCode Bot
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" />
                  <p className="text-primary-foreground/75 text-xs">Usually replies instantly</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="ml-auto text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5 overscroll-contain"
            >
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "user" ? (
                    <div className="max-w-[82%] px-3 py-2.5 rounded-2xl rounded-br-sm gradient-primary text-primary-foreground text-sm leading-relaxed shadow-sm">
                      {msg.text}
                    </div>
                  ) : typingIndex === i ? (
                    <TypingMessage
                      text={msg.text}
                      onComplete={() => setTypingIndex(null)}
                      onWord={scrollToBottom}
                    />
                  ) : (
                    <BotBubble text={msg.text} />
                  )}
                </motion.div>
              ))}

              {/* Thinking dots */}
              {isTyping && typingIndex === null && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <TypingDots />
                </motion.div>
              )}
            </div>

            {/* Quick Replies — horizontally scrollable, single line */}
            <div className="px-3 pb-2 shrink-0">
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {chatbotQuickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => handleQuickReply(reply)}
                    disabled={isTyping}
                    title={reply}
                    className="
                      shrink-0 px-2.5 py-1 rounded-full border border-border
                      text-[11px] text-muted-foreground whitespace-nowrap
                      hover:border-primary/40 hover:text-primary
                      active:scale-95
                      transition-all disabled:opacity-40
                    "
                  >
                    {truncate(reply)}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Row */}
            <div className="px-3 pb-3 pt-1 border-t border-border flex gap-2 shrink-0">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder="Type a message…"
                className="
                  flex-1 px-3 py-2 rounded-xl border border-border
                  bg-background text-foreground text-sm
                  placeholder:text-muted-foreground/60
                  focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary
                  transition-all
                "
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || isTyping}
                className="w-9 h-9 rounded-xl gradient-primary text-primary-foreground flex items-center justify-center hover:opacity-90 active:scale-95 transition-all disabled:opacity-40"
                aria-label="Send"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Utility: hide quick-reply scrollbar */}
      <style>{`.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}`}</style>
    </>
  );
};

export default FloatingChatbot;
              
