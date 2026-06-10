import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, ArrowLeft } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockMessages, mockUsers } from '@/lib/mockData';
import { timeAgo, formatTime } from '@/lib/utils';

export const StudentMessages = () => {
  const { user } = useAuthStore();
  const [active, setActive] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  const color = '#D85A30';

  const teachers = mockUsers.filter(u => u.role === 'teacher');
  const threads = teachers.map(t => {
    const msgs = messages.filter(m =>
      (m.sender_id === user?.id && m.recipient_id === t.id) ||
      (m.sender_id === t.id && m.recipient_id === user?.id)
    );
    return { teacher: t, msgs, last: msgs[msgs.length - 1] };
  }).filter(t => t.msgs.length > 0);

  const activeTeacher = teachers.find(t => t.id === active);
  const activeMsgs = threads.find(t => t.teacher.id === active)?.msgs || [];

  const send = () => {
    if (!input.trim() || !active) return;
    setMessages(m => [...m, {
      id: `msg-${Date.now()}`, school_id: 'school-001', sender_id: user!.id,
      recipient_id: active, channel_type: 'direct', body: input.trim(),
      attachments: [], is_read: false, created_at: new Date().toISOString(),
    }]);
    setInput('');
  };

  if (active && activeTeacher) {
    return (
      <div className="flex flex-col h-screen">
        <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-100 pt-16 md:pt-3">
          <button onClick={() => setActive(null)} className="p-1.5 rounded-lg hover:bg-gray-100"><ArrowLeft size={18} /></button>
          <Avatar name={activeTeacher.full_name} size="md" color="#1D9E75" />
          <div className="flex-1">
            <p className="font-semibold text-sm">{activeTeacher.full_name}</p>
            <p className="text-xs text-brand-text-secondary">Teacher</p>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8F7FF]">
          {activeMsgs.map((msg, i) => {
            const isOwn = msg.sender_id === user?.id;
            return (
              <motion.div key={msg.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}
                className={`flex gap-2 ${isOwn ? 'flex-row-reverse' : ''}`}>
                {!isOwn && <Avatar name={activeTeacher.full_name} size="sm" color="#1D9E75" />}
                <div className="max-w-[78%]">
                  <div className={`rounded-2xl px-4 py-2.5 text-sm ${isOwn ? 'rounded-tr-sm text-white' : 'bg-white rounded-tl-sm shadow-sm text-brand-text-primary'}`}
                    style={isOwn ? { backgroundColor: color } : {}}>
                    {msg.body}
                  </div>
                  <span className={`text-[10px] text-brand-text-secondary mt-0.5 block ${isOwn ? 'text-right' : ''}`}>{formatTime(msg.created_at)}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
        <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
          <input value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="Message your teacher..." className="flex-1 rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm focus:outline-none" />
          <button onClick={send} className="w-10 h-10 text-white rounded-input flex items-center justify-center" style={{ backgroundColor: color }}>
            <Send size={16} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-6">
      <PortalHeader color={color} title="Messages" />
      <div className="px-4 mt-4 space-y-2">
        {threads.map(({ teacher, last }) => (
          <Card key={teacher.id} hover onClick={() => setActive(teacher.id)} padding="sm">
            <div className="flex items-center gap-3">
              <Avatar name={teacher.full_name} size="md" color="#1D9E75" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-brand-text-primary">{teacher.full_name}</p>
                <p className="text-xs text-brand-text-secondary truncate">{last?.body}</p>
              </div>
              <span className="text-[10px] text-brand-text-secondary">{last ? timeAgo(last.created_at) : ''}</span>
            </div>
          </Card>
        ))}
        {threads.length === 0 && (
          <div className="text-center py-8 text-brand-text-secondary text-sm">No messages from teachers yet.</div>
        )}
      </div>
    </div>
  );
};
