import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, ArrowLeft, Megaphone, CheckCheck, Check } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockMessages, mockUsers, getUserById } from '@/lib/mockData';
import { timeAgo, formatTime } from '@/lib/utils';
import toast from 'react-hot-toast';

export const TeacherMessages = () => {
  const { user } = useAuthStore();
  const [active, setActive] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  const color = '#1D9E75';

  const threads = mockUsers
    .filter(u => u.role === 'parent')
    .map(parent => {
      const msgs = messages.filter(m =>
        (m.sender_id === user?.id && m.recipient_id === parent.id) ||
        (m.sender_id === parent.id && m.recipient_id === user?.id)
      );
      const last = msgs[msgs.length - 1];
      const unread = msgs.filter(m => !m.is_read && m.recipient_id === user?.id).length;
      return { parent, msgs, last, unread };
    })
    .filter(t => t.msgs.length > 0);

  const activeParent = threads.find(t => t.parent.id === active)?.parent;
  const activeMessages = threads.find(t => t.parent.id === active)?.msgs || [];

  const send = () => {
    if (!input.trim() || !active) return;
    setMessages(m => [...m, {
      id: `msg-${Date.now()}`, school_id: 'school-001', sender_id: user!.id,
      recipient_id: active, channel_type: 'direct', body: input.trim(),
      attachments: [], is_read: false, created_at: new Date().toISOString(),
    }]);
    setInput('');
  };

  if (active && activeParent) {
    return (
      <div className="flex flex-col h-screen">
        <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-100 pt-16 md:pt-3">
          <button onClick={() => setActive(null)} className="p-1.5 rounded-lg hover:bg-gray-100"><ArrowLeft size={18} /></button>
          <Avatar name={activeParent.full_name} size="md" color="#534AB7" />
          <div className="flex-1">
            <p className="font-semibold text-sm text-brand-text-primary">{activeParent.full_name}</p>
            <p className="text-xs text-brand-text-secondary">Parent</p>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8F7FF]">
          {activeMessages.map((msg, i) => {
            const isOwn = msg.sender_id === user?.id;
            return (
              <motion.div key={msg.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}
                className={`flex gap-2 ${isOwn ? 'flex-row-reverse' : ''}`}>
                {!isOwn && <Avatar name={activeParent.full_name} size="sm" color="#534AB7" />}
                <div className="max-w-[78%] space-y-0.5">
                  <div className={`rounded-2xl px-4 py-2.5 text-sm ${isOwn ? 'bg-brand-teal text-white rounded-tr-sm' : 'bg-white text-brand-text-primary rounded-tl-sm shadow-sm'}`}>{msg.body}</div>
                  <div className={`flex items-center gap-1 ${isOwn ? 'justify-end' : ''}`}>
                    <span className="text-[10px] text-brand-text-secondary">{formatTime(msg.created_at)}</span>
                    {isOwn && (msg.is_read ? <CheckCheck size={12} className="text-brand-teal" /> : <Check size={12} className="text-brand-text-secondary" />)}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
          <input value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), send())}
            placeholder="Reply..." className="flex-1 rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/30 focus:border-brand-teal" />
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
      <div className="px-4 mt-4 space-y-4">
        <Button color={color} leftIcon={<Megaphone size={16} />} className="w-full"
          onClick={() => toast.success('Broadcast composer opened')}>
          Send Class Broadcast
        </Button>
        <h3 className="text-sm font-semibold text-brand-text-secondary">Parent Conversations</h3>
        {threads.map(({ parent, last, unread }) => (
          <Card key={parent.id} hover onClick={() => setActive(parent.id)} padding="sm">
            <div className="flex items-center gap-3">
              <Avatar name={parent.full_name} size="md" color="#534AB7" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-brand-text-primary">{parent.full_name}</p>
                  <span className="text-[10px] text-brand-text-secondary">{last ? timeAgo(last.created_at) : ''}</span>
                </div>
                <p className="text-xs text-brand-text-secondary truncate">{last?.body}</p>
              </div>
              {unread > 0 && <span className="w-5 h-5 bg-brand-teal text-white text-[10px] font-bold rounded-full flex items-center justify-center">{unread}</span>}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
