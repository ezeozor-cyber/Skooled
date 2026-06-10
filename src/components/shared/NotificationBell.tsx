import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X } from 'lucide-react';
import { useNotificationStore } from '@/store/notificationStore';
import { timeAgo } from '@/lib/utils';

export const NotificationBell = () => {
  const [open, setOpen] = useState(false);
  const { notifications, unreadCount, markRead, markAllRead } = useNotificationStore();

  const typeIcons: Record<string, string> = {
    message: '💬', result: '📊', payment: '💳', attendance: '📋', general: '🔔',
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="relative p-2 rounded-xl hover:bg-white/20 transition-colors"
        aria-label={`Notifications (${unreadCount} unread)`}
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-brand-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </motion.span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              className="absolute right-0 top-full mt-2 w-80 bg-white rounded-card shadow-modal border border-gray-100 z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <h3 className="font-semibold text-brand-text-primary text-sm font-display">Notifications</h3>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <button onClick={markAllRead} className="text-xs text-brand-purple hover:underline">Mark all read</button>
                  )}
                  <button onClick={() => setOpen(false)} className="p-1 rounded hover:bg-gray-100">
                    <X size={14} />
                  </button>
                </div>
              </div>
              <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
                {notifications.length === 0 ? (
                  <p className="text-sm text-brand-text-secondary text-center py-8">No notifications</p>
                ) : notifications.slice(0, 10).map(n => (
                  <div
                    key={n.id}
                    onClick={() => markRead(n.id)}
                    className={`px-4 py-3 cursor-pointer transition-colors hover:bg-gray-50 ${!n.is_read ? 'bg-[#F8F7FF]' : ''}`}
                  >
                    <div className="flex gap-3">
                      <span className="text-lg flex-shrink-0">{typeIcons[n.notification_type] || '🔔'}</span>
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs font-medium text-brand-text-primary leading-snug ${!n.is_read ? 'font-semibold' : ''}`}>{n.title}</p>
                        <p className="text-xs text-brand-text-secondary mt-0.5 leading-snug truncate">{n.body}</p>
                        <p className="text-[10px] text-brand-text-secondary mt-1">{timeAgo(n.created_at)}</p>
                      </div>
                      {!n.is_read && <span className="w-2 h-2 bg-brand-purple rounded-full flex-shrink-0 mt-1" />}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
