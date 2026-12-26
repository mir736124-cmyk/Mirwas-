import { useRef, useState } from 'react';
import { Send, X, Sparkles, MessageCircle } from 'lucide-react';
import type { AcademySettings, Language } from '../types';
import { DEFAULT_AI_BOT } from '../data/seedData';
import { generateAiAssistantReply } from '../utils/logic';
import { ImageWithFallback } from './SharedUI';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

const QUICK_PROMPTS: Record<Language, string[]> = {
  en: ['Courses?', 'Fees?', 'Online Admission?', 'Online Class?', 'Address & QR?', 'WhatsApp Number?'],
  ur: ['کورسز؟', 'فیس؟', 'آن لائن داخلہ؟', 'آن لائن کلاس؟', 'پتہ اور لوکیشن؟', 'واٹس ایپ نمبر؟'],
  ps: ['کورسونه؟', 'فیسونه؟', 'آنلاین داخله؟', 'آنلاین ټولګی؟', 'ادرس او موقعیت؟', 'واټساپ نمبر؟'],
};

export function AiChatPanel({
  lang,
  settings,
  courseNames,
  title,
  subtitle,
  onClose,
  fullHeight = false,
}: {
  lang: Language;
  settings: AcademySettings;
  courseNames: string[];
  title: string;
  subtitle: string;
  onClose?: () => void;
  fullHeight?: boolean;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: generateAiAssistantReply('hello', lang, settings, courseNames),
    },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = generateAiAssistantReply(trimmed, lang, settings, courseNames);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: reply },
    ]);
    setInput('');
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 40);
  };

  return (
    <div className={`glass-panel-glow rounded-2xl overflow-hidden flex flex-col ${fullHeight ? 'h-[580px]' : 'h-[470px] w-[min(370px,calc(100vw-24px))]'}`}>
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-gradient-to-r from-indigo-600/80 via-purple-600/80 to-cyan-600/80 border-b border-white/15">
        <div className="flex items-center gap-3 min-w-0">
          <ImageWithFallback
            src={DEFAULT_AI_BOT}
            alt="AI Assistant Bot"
            className="w-10 h-10 rounded-full object-cover border border-cyan-300/70 shrink-0"
            fallbackLabel="AI"
          />
          <div className="min-w-0">
            <h3 className="font-display font-bold text-white text-sm truncate">{title}</h3>
            <p className="text-xs text-cyan-100 truncate">{subtitle}</p>
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI chat"
            className="w-8 h-8 rounded-lg bg-black/25 hover:bg-rose-500/80 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                m.sender === 'user'
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                  : 'bg-slate-900/90 border border-indigo-400/25 text-slate-100'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="px-3 pb-2 flex flex-wrap gap-1.5">
        {QUICK_PROMPTS[lang].map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => send(prompt)}
            className="text-xs px-2.5 py-1 rounded-lg bg-indigo-950/90 hover:bg-indigo-700/80 border border-indigo-400/30 text-cyan-200 transition-colors cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="p-3 border-t border-indigo-400/20 flex items-center gap-2 bg-slate-950/60"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={lang === 'ur' ? 'اپنا سوال لکھیں...' : lang === 'ps' ? 'خپله پوښتنه ولیکئ...' : 'Ask about courses, fees, address...'}
          aria-label="Ask AI question"
          className="bca-input !py-2 !text-sm"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="w-10 h-10 rounded-xl shiny-btn-cyan text-white flex items-center justify-center shrink-0 cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

export function FloatingAiAssistant({
  lang,
  settings,
  courseNames,
  title,
  subtitle,
}: {
  lang: Language;
  settings: AcademySettings;
  courseNames: string[];
  title: string;
  subtitle: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-20 lg:bottom-6 end-4 z-40 no-print flex flex-col items-end gap-3">
      {open && (
        <AiChatPanel
          lang={lang}
          settings={settings}
          courseNames={courseNames}
          title={title}
          subtitle={subtitle}
          onClose={() => setOpen(false)}
        />
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={title}
        className="animate-float-slow group flex items-center gap-2 rounded-full p-1 sm:pe-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 border border-cyan-300/60 shadow-[0_10px_30px_rgba(99,102,241,0.55)] hover:scale-105 transition-transform cursor-pointer"
      >
        <ImageWithFallback
          src={DEFAULT_AI_BOT}
          alt="Ask AI Robot"
          className="w-11 h-11 rounded-full object-cover border-2 border-white/80 shrink-0"
          fallbackLabel="AI"
        />
        <span className="hidden sm:flex text-sm font-bold text-white items-center gap-1 whitespace-nowrap">
          {open ? <MessageCircle className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-amber-300" />}
          Ask AI
        </span>
      </button>
    </div>
  );
}
