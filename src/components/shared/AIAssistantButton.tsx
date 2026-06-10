import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, CheckCircle, Calendar, Loader2 } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Avatar } from '@/components/ui/Avatar';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  type?: 'booking' | 'default';
}

const DEMO_FLOW: { trigger: string; response: string; type?: 'booking' }[] = [
  {
    trigger: 'When are Term 3 fees due?',
    response: "Term 3 fees are due by **31 July 2025**. You can pay via card, EFT, or instant EFT in the Skooled app under the Payments tab. Would you like me to set a reminder?",
  },
  {
    trigger: "Can I book a meeting with Thabo's maths teacher?",
    response: "Of course! Mrs Dlamini is available on **Thursday 17 July at 14:00** or **Friday 18 July at 11:00**. Which works for you?",
  },
  {
    trigger: 'Thursday 14:00 please',
    response: "Done! Your meeting with **Mrs Dlamini** is confirmed for **Thursday 17 July at 14:00**. You'll receive a calendar invite shortly. Is there anything else I can help with?",
    type: 'booking',
  },
];

export const AIAssistantButton = () => {
  const [open, setOpen] = useState(false);
  const { school, student, user } = useAuthStore();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', text: `Hi ${user?.full_name?.split(' ')[0] || 'there'}! 👋 I'm the **${school?.name}** school assistant. I'm available 24/7 to help you with fees, timetables, results, bookings, and more. What can I help you with today?` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [demoIdx, setDemoIdx] = useState(0);
  const [showBookingConfirm, setShowBookingConfirm] = useState(false);

  const handleSend = async (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    setMessages(m => [...m, { role: 'user', text: msg }]);
    setIsTyping(true);
    await new Promise(r => setTimeout(r, 1000 + Math.random() * 800));
    setIsTyping(false);
    const demo = DEMO_FLOW[demoIdx % DEMO_FLOW.length];
    const response = demo.response;
    setMessages(m => [...m, { role: 'assistant', text: response, type: demo.type }]);
    if (demo.type === 'booking') setShowBookingConfirm(true);
    setDemoIdx(i => i + 1);
  };

  const renderText = (text: string) => {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  };

  return (
    <>
      {/* AI Button */}
      <motion.button
        animate={{ boxShadow: ['0 0 0 0 rgba(83,74,183,0.4)', '0 0 0 12px rgba(83,74,183,0)', '0 0 0 0 rgba(83,74,183,0)'] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setOpen(true)}
        className="flex items-center gap-2.5 bg-brand-purple text-white px-5 py-3 rounded-full shadow-lg font-medium text-sm"
        aria-label="Open school AI assistant"
      >
        <motion.div
          animate={{ rotate: [0, -10, 10, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <Bot size={20} />
        </motion.div>
        <span className="hidden sm:inline">Ask the school assistant</span>
        <span className="sm:hidden">Ask AI</span>
        <span className="bg-white/20 text-[10px] font-bold px-1.5 py-0.5 rounded-full">24/7</span>
      </motion.button>

      {/* Chat Modal */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 60 }}
              transition={{ type: 'spring', damping: 28, stiffness: 350 }}
              className="relative w-full md:w-[400px] md:mr-6 md:mb-6 bg-white rounded-t-[20px] md:rounded-card shadow-modal flex flex-col h-[85vh] md:h-[600px] overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 bg-brand-purple text-white">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                  <Bot size={18} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm font-display">{school?.name} Assistant</p>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-white/80">Online · Available 24/7</span>
                  </div>
                </div>
                <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-white/20 transition-colors">
                  <X size={18} />
                </button>
              </div>

              {/* Context bar */}
              {student && (
                <div className="px-4 py-2 bg-[#F8F7FF] border-b border-gray-100 flex items-center gap-2">
                  <Avatar name={student.full_name} size="xs" color="#534AB7" />
                  <span className="text-xs text-brand-text-secondary">
                    Chatting about <strong className="text-brand-text-primary">{student.full_name}</strong> · Grade {student.grade}{student.class_name}
                  </span>
                </div>
              )}

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-7 h-7 bg-brand-purple rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Bot size={14} className="text-white" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-brand-purple text-white rounded-tr-sm'
                          : 'bg-gray-100 text-brand-text-primary rounded-tl-sm'
                      }`}
                      dangerouslySetInnerHTML={{ __html: renderText(msg.text) }}
                    />
                  </motion.div>
                ))}

                {isTyping && (
                  <div className="flex gap-2">
                    <div className="w-7 h-7 bg-brand-purple rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot size={14} className="text-white" />
                    </div>
                    <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 items-center">
                      {[0, 1, 2].map(i => (
                        <motion.span key={i} animate={{ y: [0, -4, 0] }} transition={{ delay: i * 0.15, repeat: Infinity, duration: 0.6 }}
                          className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                      ))}
                    </div>
                  </div>
                )}

                {showBookingConfirm && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                      <Calendar size={20} className="text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-emerald-800">Meeting Confirmed!</p>
                      <p className="text-xs text-emerald-700">Mrs Dlamini · Thu 17 Jul · 14:00</p>
                    </div>
                    <CheckCircle size={20} className="text-emerald-600" />
                  </motion.div>
                )}
              </div>

              {/* Quick replies */}
              {messages.length <= 2 && (
                <div className="px-4 pb-2 flex gap-2 overflow-x-auto scrollbar-hide">
                  {DEMO_FLOW.map((f, i) => (
                    <button key={i} onClick={() => handleSend(f.trigger)}
                      className="text-xs bg-[#F8F7FF] text-brand-purple border border-[rgba(83,74,183,0.2)] rounded-full px-3 py-1.5 whitespace-nowrap hover:bg-brand-purple hover:text-white transition-colors flex-shrink-0">
                      {f.trigger}
                    </button>
                  ))}
                </div>
              )}

              {/* GHL_WIDGET_EMBED: Replace src with school's GHL widget URL from schools.ghl_widget_code
                  Pre-authenticated with: ?name=${parent.fullName}&child=${student.fullName}&grade=${student.grade}&school=${school.name}&token=${signedToken}
                  <iframe src={`${school.ghl_widget_code}?name=${encodeURIComponent(user.full_name)}&child=${encodeURIComponent(student.full_name)}&grade=${student.grade}&school=${encodeURIComponent(school.name)}`}
                    className="flex-1 w-full" title="School AI Assistant" allow="microphone" /> */}

              {/* Input */}
              <div className="p-3 border-t border-gray-100 flex gap-2 items-end">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                  placeholder="Type a message..."
                  className="flex-1 rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple"
                />
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isTyping}
                  className="w-10 h-10 bg-brand-purple text-white rounded-input flex items-center justify-center disabled:opacity-50 flex-shrink-0"
                  aria-label="Send message"
                >
                  {isTyping ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
