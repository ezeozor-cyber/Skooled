import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Paperclip, ArrowLeft, Calendar, CheckCheck, Check } from 'lucide-react';
import { format } from 'date-fns';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockMessages, mockUsers, getUserById } from '@/lib/mockData';
import { timeAgo, formatTime } from '@/lib/utils';
import toast from 'react-hot-toast';

const AVAILABLE_SLOTS = [
  { date: 'Thu 22 May', time: '14:00', available: true },
  { date: 'Thu 22 May', time: '15:00', available: false },
  { date: 'Fri 23 May', time: '11:00', available: true },
  { date: 'Fri 23 May', time: '14:30', available: true },
];

export const ParentMessages = () => {
  const { user } = useAuthStore();
  const [activeThread, setActiveThread] = useState<string | null>(null);
  const [inputMsg, setInputMsg] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  const [showBooking, setShowBooking] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const threads = mockUsers
    .filter(u => u.role === 'teacher' || u.role === 'management')
    .map(teacher => {
      const msgs = messages.filter(m =>
        (m.sender_id === user?.id && m.recipient_id === teacher.id) ||
        (m.sender_id === teacher.id && m.recipient_id === user?.id)
      );
      const last = msgs[msgs.length - 1];
      return { teacher, msgs, last };
    })
    .filter(t => t.msgs.length > 0);

  const activeTeacher = threads.find(t => t.teacher.id === activeThread)?.teacher;
  const activeMessages = threads.find(t => t.teacher.id === activeThread)?.msgs || [];

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [activeMessages]);

  const sendMessage = () => {
    if (!inputMsg.trim() || !activeThread) return;
    const newMsg = {
      id: `msg-${Date.now()}`,
      school_id: 'school-001',
      sender_id: user!.id,
      recipient_id: activeThread,
      channel_type: 'direct' as const,
      body: inputMsg.trim(),
      attachments: [],
      is_read: false,
      created_at: new Date().toISOString(),
    };
    setMessages(m => [...m, newMsg]);
    setInputMsg('');
  };

  const handleBookMeeting = () => {
    if (selectedSlot === null) { toast.error('Please select a time slot'); return; }
    toast.success(`Meeting booked for ${AVAILABLE_SLOTS[selectedSlot].date} at ${AVAILABLE_SLOTS[selectedSlot].time}!`);
    setShowBooking(false);
    setSelectedSlot(null);
  };

  if (activeThread && activeTeacher) {
    return (
      <div className="flex flex-col h-screen">
        {/* Thread header */}
        <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-100 pt-16 md:pt-3">
          <button onClick={() => setActiveThread(null)} className="p-1.5 rounded-lg hover:bg-gray-100" aria-label="Back">
            <ArrowLeft size={18} />
          </button>
          <Avatar name={activeTeacher.full_name} size="md" color="#1D9E75" />
          <div className="flex-1">
            <p className="font-semibold text-sm text-brand-text-primary">{activeTeacher.full_name}</p>
            <p className="text-xs text-brand-text-secondary capitalize">{activeTeacher.role}</p>
          </div>
          <button onClick={() => setShowBooking(true)} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F8F7FF] text-brand-purple rounded-xl text-xs font-medium">
            <Calendar size={12} /> Book meeting
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8F7FF]">
          {activeMessages.map((msg, i) => {
            const isOwn = msg.sender_id === user?.id;
            const sender = getUserById(msg.sender_id);
            return (
              <motion.div key={msg.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}
                className={`flex gap-2 ${isOwn ? 'flex-row-reverse' : ''}`}>
                {!isOwn && <Avatar name={sender?.full_name || ''} size="sm" color="#1D9E75" />}
                <div className={`max-w-[78%] space-y-0.5`}>
                  <div className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${isOwn ? 'bg-brand-purple text-white rounded-tr-sm' : 'bg-white text-brand-text-primary rounded-tl-sm shadow-sm'}`}>
                    {msg.body}
                  </div>
                  <div className={`flex items-center gap-1 ${isOwn ? 'justify-end' : ''}`}>
                    <span className="text-[10px] text-brand-text-secondary">{formatTime(msg.created_at)}</span>
                    {isOwn && (msg.is_read ? <CheckCheck size={12} className="text-brand-teal" /> : <Check size={12} className="text-brand-text-secondary" />)}
                  </div>
                </div>
              </motion.div>
            );
          })}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <div className="p-3 bg-white border-t border-gray-100 flex gap-2 items-end pb-safe" style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
          <button className="p-2.5 rounded-xl hover:bg-gray-100 transition-colors text-brand-text-secondary" aria-label="Attach file">
            <Paperclip size={18} />
          </button>
          <input
            value={inputMsg}
            onChange={e => setInputMsg(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage())}
            placeholder="Type a message..."
            className="flex-1 rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple"
          />
          <motion.button whileTap={{ scale: 0.92 }} onClick={sendMessage} disabled={!inputMsg.trim()}
            className="w-10 h-10 bg-brand-purple text-white rounded-input flex items-center justify-center disabled:opacity-50" aria-label="Send">
            <Send size={16} />
          </motion.button>
        </div>

        {/* Booking modal */}
        <Modal isOpen={showBooking} onClose={() => setShowBooking(false)} title="Book a Parent-Teacher Meeting">
          <div className="p-5 space-y-4">
            <p className="text-sm text-brand-text-secondary">Select an available time slot to meet with {activeTeacher.full_name}.</p>
            <div className="grid grid-cols-2 gap-2">
              {AVAILABLE_SLOTS.map((slot, i) => (
                <button key={i} disabled={!slot.available} onClick={() => setSelectedSlot(i)}
                  className={`p-3 rounded-xl border-2 text-sm transition-all ${!slot.available ? 'opacity-40 cursor-not-allowed border-gray-100' : selectedSlot === i ? 'border-brand-purple bg-[#F8F7FF] text-brand-purple' : 'border-gray-100 hover:border-brand-purple/40'}`}>
                  <p className="font-semibold">{slot.date}</p>
                  <p className="text-brand-text-secondary">{slot.time}</p>
                  {!slot.available && <p className="text-[10px] text-red-400 mt-0.5">Booked</p>}
                </button>
              ))}
            </div>
            <Button onClick={handleBookMeeting} className="w-full" leftIcon={<Calendar size={16} />}>Confirm Booking</Button>
          </div>
        </Modal>
      </div>
    );
  }

  return (
    <div className="pb-6">
      <PortalHeader color="#534AB7" title="Messages" />
      <div className="px-4 mt-4 space-y-2">
        {threads.map(({ teacher, msgs, last }) => {
          const unread = msgs.filter(m => !m.is_read && m.recipient_id === user?.id).length;
          return (
            <Card key={teacher.id} hover onClick={() => setActiveThread(teacher.id)} padding="sm">
              <div className="flex items-center gap-3">
                <Avatar name={teacher.full_name} size="md" color="#1D9E75" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-brand-text-primary">{teacher.full_name}</p>
                    <span className="text-[10px] text-brand-text-secondary flex-shrink-0">{last ? timeAgo(last.created_at) : ''}</span>
                  </div>
                  <p className="text-xs text-brand-text-secondary truncate">{last?.body}</p>
                </div>
                {unread > 0 && (
                  <span className="w-5 h-5 bg-brand-purple text-white text-[10px] font-bold rounded-full flex items-center justify-center flex-shrink-0">
                    {unread}
                  </span>
                )}
              </div>
            </Card>
          );
        })}
        {threads.length === 0 && (
          <div className="text-center py-12 text-brand-text-secondary text-sm">No messages yet.</div>
        )}
      </div>
    </div>
  );
};
