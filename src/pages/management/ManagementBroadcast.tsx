import { useState } from 'react';
import { motion } from 'framer-motion';
import { Megaphone, Send, AlertTriangle, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockBulletins } from '@/lib/mockData';
import { timeAgo, formatCurrency } from '@/lib/utils';

const color = '#185FA5';

export const ManagementBroadcast = () => {
  const [isEmergency, setIsEmergency] = useState(false);
  const [channel, setChannel] = useState<'push' | 'sms' | 'both'>('push');
  const [target, setTarget] = useState('all');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const estimatedRecipients = target === 'all' ? 487 : target === 'grade9' ? 67 : 30;
  const smsCost = channel !== 'push' ? estimatedRecipients * 0.08 : 0;

  const handleSend = () => {
    // AFRICAS_TALKING: POST to /sms/send endpoint when emergency broadcast or absence notification
    toast.success(`Broadcast sent to ${estimatedRecipients} recipients!`);
    setTitle('');
    setBody('');
  };

  return (
    <div className="pb-6">
      <PortalHeader color={color} title="Broadcast Centre" />

      <div className="px-4 mt-4 space-y-4 md:px-6">
        {/* Compose */}
        <Card>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-4 font-display">New Broadcast</h3>

          <div className="space-y-3">
            {/* Emergency toggle */}
            <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-xl">
              <div className="flex items-center gap-2">
                <AlertTriangle size={16} className="text-brand-danger" />
                <div>
                  <p className="text-sm font-semibold text-brand-danger">Emergency Broadcast</p>
                  <p className="text-xs text-brand-text-secondary">Sends immediately with high priority</p>
                </div>
              </div>
              <button
                onClick={() => setIsEmergency(e => !e)}
                className={`w-12 h-6 rounded-full relative transition-all ${isEmergency ? 'bg-brand-danger' : 'bg-gray-200'}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${isEmergency ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            <Input label="Title" placeholder="e.g. Important notice regarding exams" value={title} onChange={e => setTitle(e.target.value)} />

            <div>
              <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Message</label>
              <textarea className="w-full rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-200" rows={4}
                placeholder="Type your message..." value={body} onChange={e => setBody(e.target.value)} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Target</label>
                <select className="w-full rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm" value={target} onChange={e => setTarget(e.target.value)}>
                  <option value="all">All Parents (487)</option>
                  <option value="grade9">Grade 9 (67)</option>
                  <option value="grade9b">Grade 9B (30)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Channel</label>
                <select className="w-full rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm" value={channel} onChange={e => setChannel(e.target.value as typeof channel)}>
                  <option value="push">Push Notification</option>
                  <option value="sms">SMS Only</option>
                  <option value="both">Push + SMS</option>
                </select>
              </div>
            </div>

            {/* SMS cost preview */}
            {channel !== 'push' && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800">
                <strong>Estimated SMS cost:</strong> {formatCurrency(smsCost)} ({estimatedRecipients} recipients × R0.08)
              </div>
            )}

            <Button
              className="w-full"
              color={isEmergency ? '#E24B4A' : color}
              size="lg"
              leftIcon={<Send size={16} />}
              disabled={!title.trim() || !body.trim()}
              onClick={handleSend}
            >
              {isEmergency ? '🚨 Send Emergency Broadcast' : 'Send Broadcast'}
            </Button>
          </div>
        </Card>

        {/* Sent broadcasts */}
        <div>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-2 font-display">Sent Broadcasts</h3>
          <div className="space-y-2">
            {mockBulletins.map((b, i) => (
              <motion.div key={b.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}>
                <Card padding="sm">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <Megaphone size={14} style={{ color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-brand-text-primary truncate">{b.title}</p>
                      <p className="text-xs text-brand-text-secondary">{timeAgo(b.created_at)}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <div className="flex items-center gap-1">
                          <Eye size={11} className="text-brand-text-secondary" />
                          <span className="text-[10px] text-brand-text-secondary">{b.read_count}/{b.total_recipients} read</span>
                        </div>
                        <div className="flex-1 bg-gray-200 rounded-full h-1">
                          <div className="bg-brand-teal h-1 rounded-full" style={{ width: `${(b.read_count / b.total_recipients) * 100}%` }} />
                        </div>
                        <span className="text-[10px] font-medium text-brand-teal">{Math.round((b.read_count / b.total_recipients) * 100)}%</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
