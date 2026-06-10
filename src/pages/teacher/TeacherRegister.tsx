import { useState } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Send, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Modal } from '@/components/ui/Modal';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockStudents, mockAttendance } from '@/lib/mockData';
import type { AttendanceStatus, Student } from '@/types';

type StatusMap = Record<string, AttendanceStatus>;

const STATUS_CONFIG: Record<AttendanceStatus, { label: string; color: string; bg: string }> = {
  present: { label: 'P', color: '#1D9E75', bg: '#f0fdf4' },
  absent: { label: 'A', color: '#E24B4A', bg: '#fef2f2' },
  late: { label: 'L', color: '#EF9F27', bg: '#fffbeb' },
  excused: { label: 'E', color: '#185FA5', bg: '#eff6ff' },
};

export const TeacherRegister = () => {
  const color = '#1D9E75';
  const today = format(new Date(), 'dd MMMM yyyy');

  const initStatus = Object.fromEntries(
    mockAttendance.filter(a => a.date === '2025-05-22').map(a => [a.student_id, a.status as AttendanceStatus])
  ) as StatusMap;

  const [statuses, setStatuses] = useState<StatusMap>({
    ...Object.fromEntries(mockStudents.map(s => [s.id, 'present' as AttendanceStatus])),
    ...initStatus,
  });

  const [drawer, setDrawer] = useState<Student | null>(null);
  const [showNotify, setShowNotify] = useState(false);

  const cycle = (studentId: string) => {
    const order: AttendanceStatus[] = ['present', 'absent', 'late', 'excused'];
    const cur = statuses[studentId] || 'present';
    const next = order[(order.indexOf(cur) + 1) % order.length];
    setStatuses(s => ({ ...s, [studentId]: next }));
  };

  const absentCount = Object.values(statuses).filter(s => s === 'absent').length;
  const lateCount = Object.values(statuses).filter(s => s === 'late').length;

  const handleSubmitRegister = () => {
    toast.success('Register submitted! Parents of absent learners notified.');
  };

  return (
    <div className="pb-6">
      <PortalHeader color={color} title="Class Register" subtitle={`Grade 9B · ${today}`} />

      <div className="px-4 mt-4 space-y-4">
        {/* Summary */}
        <div className="grid grid-cols-4 gap-2">
          {(['present', 'absent', 'late', 'excused'] as AttendanceStatus[]).map(status => {
            const count = Object.values(statuses).filter(s => s === status).length;
            const cfg = STATUS_CONFIG[status];
            return (
              <Card key={status} padding="sm" className="text-center">
                <p className="text-xl font-bold font-display" style={{ color: cfg.color }}>{count}</p>
                <p className="text-[10px] text-brand-text-secondary capitalize">{status}</p>
              </Card>
            );
          })}
        </div>

        {/* Student grid */}
        <div className="space-y-2">
          {mockStudents.map((student, i) => {
            const status = statuses[student.id] || 'present';
            const cfg = STATUS_CONFIG[status];
            return (
              <motion.div key={student.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                <div className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-card border border-[rgba(83,74,183,0.08)]">
                  <button onClick={() => setDrawer(student)} className="flex-shrink-0">
                    <Avatar name={student.full_name} size="md" color={color} />
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-brand-text-primary">{student.full_name}</p>
                    <p className="text-xs text-brand-text-secondary">{student.learner_number}</p>
                  </div>
                  <button
                    onClick={() => cycle(student.id)}
                    className="w-10 h-10 rounded-xl font-bold text-sm transition-all select-none"
                    style={{ backgroundColor: cfg.bg, color: cfg.color, border: `2px solid ${cfg.color}40` }}
                    aria-label={`Mark ${student.full_name} as ${status}`}
                  >
                    {cfg.label}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Submit */}
        <div className="flex gap-2">
          {(absentCount > 0 || lateCount > 0) && (
            <Button variant="outline" size="md" leftIcon={<Send size={14} />} className="flex-1 text-brand-teal border-brand-teal"
              onClick={() => setShowNotify(true)}>
              Notify Parents ({absentCount + lateCount})
            </Button>
          )}
          <Button color={color} size="md" className="flex-1" onClick={handleSubmitRegister}>
            Submit Register
          </Button>
        </div>
      </div>

      {/* Student drawer */}
      <Modal isOpen={!!drawer} onClose={() => setDrawer(null)} title={drawer?.full_name}>
        <div className="p-5 space-y-3">
          {drawer && (
            <>
              <div className="flex items-center gap-3">
                <Avatar name={drawer.full_name} size="xl" color={color} />
                <div>
                  <p className="text-sm text-brand-text-secondary">Grade {drawer.grade}{drawer.class_name}</p>
                  <p className="text-xs text-brand-text-secondary">{drawer.learner_number}</p>
                </div>
              </div>
              {drawer.medical_info && Object.keys(drawer.medical_info).length > 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                  <p className="text-xs font-semibold text-amber-800 mb-1">Medical Info</p>
                  {Object.entries(drawer.medical_info).map(([k, v]) => (
                    <p key={k} className="text-xs text-amber-700"><strong>{k}:</strong> {v}</p>
                  ))}
                </div>
              )}
              {drawer.emergency_contacts.map((c, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl">
                  <div>
                    <p className="text-xs font-semibold text-brand-text-primary">{c.name}</p>
                    <p className="text-[10px] text-brand-text-secondary">{c.relationship}</p>
                  </div>
                  <a href={`tel:${c.phone}`} className="text-xs text-brand-purple font-medium">{c.phone}</a>
                </div>
              ))}
            </>
          )}
        </div>
      </Modal>

      {/* Notify modal */}
      <Modal isOpen={showNotify} onClose={() => setShowNotify(false)} title="Notify Parents of Absences">
        <div className="p-5 space-y-3">
          <p className="text-sm text-brand-text-secondary">The following message will be sent to parents:</p>
          <div className="bg-[#F8F7FF] rounded-xl p-3 text-sm text-brand-text-secondary italic">
            "This is an automated message from St Mary's College. Your child was marked absent/late during Period 1 today ({today}). If this is incorrect, please contact the school office."
          </div>
          <Button color={color} className="w-full" leftIcon={<Send size={16} />}
            onClick={() => { toast.success('Parents notified!'); setShowNotify(false); }}>
            Send to {absentCount + lateCount} Parents
          </Button>
        </div>
      </Modal>
    </div>
  );
};
