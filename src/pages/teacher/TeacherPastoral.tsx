import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockCases, mockStudents } from '@/lib/mockData';
import { formatDate } from '@/lib/utils';
import type { CaseStatus } from '@/types';

const statusConfig: Record<CaseStatus, { variant: 'warning' | 'info' | 'success' | 'danger'; icon: typeof Clock }> = {
  open: { variant: 'warning', icon: AlertCircle },
  investigating: { variant: 'info', icon: Clock },
  resolved: { variant: 'success', icon: CheckCircle },
  escalated: { variant: 'danger', icon: AlertCircle },
};

export const TeacherPastoral = () => {
  const [showCreate, setShowCreate] = useState(false);
  const color = '#1D9E75';

  return (
    <div className="pb-6">
      <PortalHeader color={color} title="Pastoral Care" subtitle="Disciplinary & Wellbeing" />

      <div className="px-4 mt-4 space-y-4">
        <Button color={color} leftIcon={<Plus size={16} />} className="w-full" onClick={() => setShowCreate(true)}>
          Report New Case
        </Button>

        <div className="space-y-3">
          {mockCases.map((c, i) => {
            const student = mockStudents.find(s => s.id === c.student_id);
            const cfg = statusConfig[c.status];
            const StatusIcon = cfg.icon;
            return (
              <motion.div key={c.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <Card>
                  <div className="flex items-start gap-3">
                    <Avatar name={student?.full_name || ''} size="md" color={color} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-brand-text-primary">{student?.full_name}</p>
                        <Badge variant={cfg.variant} className="capitalize">{c.status}</Badge>
                      </div>
                      <p className="text-xs font-medium text-brand-text-secondary capitalize mt-0.5">{c.case_type}</p>
                      <p className="text-xs text-brand-text-secondary mt-1 leading-snug">{c.description}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-[10px] text-brand-text-secondary">{formatDate(c.created_at)}</span>
                        {c.parent_notified && <Badge variant="success" className="text-[10px]">Parent notified</Badge>}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="ghost" className="flex-1 text-brand-teal" onClick={() => toast.success('Case updated')}>Update</Button>
                    <Button size="sm" variant="ghost" className="flex-1 text-brand-purple" onClick={() => toast.success('Referred to counsellor')}>Refer</Button>
                    <Button size="sm" color={color} className="flex-1" onClick={() => toast.success('Case resolved')}>Resolve</Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Report New Case">
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Learner</label>
            <select className="w-full rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm">
              {mockStudents.map(s => <option key={s.id} value={s.id}>{s.full_name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Case Type</label>
            <select className="w-full rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm">
              {['misconduct', 'bullying', 'attendance', 'academic_concern', 'wellbeing', 'other'].map(t => (
                <option key={t} value={t}>{t.replace('_', ' ')}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Description</label>
            <textarea className="w-full rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-teal/30" rows={4} placeholder="Describe the incident..." />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="rounded" />
            <span className="text-sm text-brand-text-secondary">Notify parent immediately</span>
          </label>
          <Button color={color} className="w-full" onClick={() => { toast.success('Case reported'); setShowCreate(false); }}>
            Submit Case
          </Button>
        </div>
      </Modal>
    </div>
  );
};
