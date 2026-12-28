import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, MessageSquareText } from 'lucide-react';

type Message = {
  role: 'ai' | 'user';
  text: string;
  isNew?: boolean;
};

const INITIAL_MESSAGE: Message = {
  role: 'ai',
  text: "Hi! I'm O.M.N.I., Carl's portfolio assistant. Ask me about his projects, experience, skills, or how to contact him.",
  isNew: false,
};

function TypingDots() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mr-auto flex gap-2.5"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-line bg-brand-soft">
        <Bot size={15} className="text-brand-deep" aria-hidden="true" />
      </div>
      <div className="flex h-10 items-center gap-1 border border-line bg-surface px-4" role="status" aria-label="Assistant is typing">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="block h-1.5 w-1.5 animate-bounce rounded-full bg-brand/70"
            style={{ animationDuration: '0.9s', animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function MessageBubble({ msg, scrollToBottom }: { msg: Message; scrollToBottom: () => void }) {
  const isUser = msg.role === 'user';
  const [displayedText, setDisplayedText] = useState(msg.isNew && !isUser ? '' : msg.text);
  const [isAnimating, setIsAnimating] = useState(msg.isNew && !isUser);

  useEffect(() => {
    if (msg.isNew && !isUser) {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedText(msg.text.slice(0, i + 1));
        i++;
        scrollToBottom();
        if (i >= msg.text.length) {
          clearInterval(interval);
          setIsAnimating(false);
          msg.isNew = false;
        }
      }, 15);
      return () => clearInterval(interval);
    }
  }, [msg, isUser, scrollToBottom]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex gap-2.5 ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'} max-w-[92%]`}
    >
      {/* Avatar: icon for assistant, initial for user */}
      <div
        aria-hidden="true"
        className={`flex h-7 w-7 shrink-0 items-center justify-center border text-[11px] font-semibold ${
          isUser ? 'border-line bg-ink text-white' : 'border-line bg-brand-soft text-brand-deep'
        }`}
      >
        {isUser ? 'C' : <Bot size={14} />}
      </div>

      <div
        className={`px-3.5 py-2.5 text-[13px] leading-relaxed ${
          isUser
            ? 'border border-line bg-ink text-white'
            : 'border border-line bg-surface text-ink'
        }`}
      >
        {displayedText}
        {isAnimating && (
          <span className="ml-1 inline-block h-3.5 w-1 animate-pulse bg-brand/70 align-middle" aria-hidden="true" />
        )}
      </div>
    </motion.div>
  );
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
  }, []);

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isTyping, isOpen, scrollToBottom]);

  // Close with Escape while the panel is open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const userMsg = input.trim();
    if (!userMsg || isTyping) return;

    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });

      if (!res.ok) throw new Error('Network error');
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: data.reply || "Sorry — I couldn't process that right now.", isNew: true },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: "I'm having trouble connecting right now. Please try again later, or email Carl directly at carlmickynieva@gmail.com.",
          isNew: true,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col items-end gap-3 md:bottom-6 md:right-6">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            role="dialog"
            aria-label="O.M.N.I. portfolio assistant chat"
            className="flex h-[480px] max-h-[75vh] w-[calc(100vw-2rem)] flex-col overflow-hidden border border-line bg-surface shadow-nb-lg sm:w-[380px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-line bg-brand-soft px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center border border-line bg-surface">
                  <Bot size={18} className="text-brand-deep" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold leading-none">O.M.N.I.</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                    Portfolio Assistant
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="flex h-8 w-8 items-center justify-center border border-line bg-surface text-subtle transition-colors hover:text-ink"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            {/* Messages */}
            <div className="no-scrollbar flex flex-1 flex-col gap-4 overflow-y-auto bg-cream px-4 py-5">
              {messages.map((msg, idx) => (
                <MessageBubble key={idx} msg={msg} scrollToBottom={scrollToBottom} />
              ))}
              {isTyping && <TypingDots />}
              <div ref={messagesEndRef} className="h-px shrink-0" />
            </div>

            {/* Input */}
            <div className="border-t border-line bg-surface p-3">
              <form onSubmit={handleSend} className="flex items-center gap-2">
                <label htmlFor="omni-chat-input" className="sr-only">
                  Ask about Carl&apos;s background, projects, or contact details
                </label>
                <input
                  id="omni-chat-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Carl's work..."
                  className="flex-1 border border-line bg-cream px-3.5 py-2.5 text-[13px] text-ink placeholder-subtle/70 focus:outline-none focus:ring-2 focus:ring-brand"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-line bg-brand text-white transition-opacity hover:bg-brand-deep disabled:opacity-40"
                >
                  <Send size={15} aria-hidden="true" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Close portfolio assistant' : 'Open portfolio assistant'}
        aria-expanded={isOpen}
        className="flex h-12 w-12 items-center justify-center border border-line bg-brand text-white shadow-nb hover:bg-brand-deep"
      >
        {isOpen ? <X size={22} aria-hidden="true" /> : <MessageSquareText size={22} aria-hidden="true" />}
      </motion.button>
    </div>
  );
}
