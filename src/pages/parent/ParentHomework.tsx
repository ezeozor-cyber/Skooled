import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, Download, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockAssignments, mockSubmissions, mockSubjects } from '@/lib/mockData';
import { getDueDateLabel, formatDate, formatDateTime } from '@/lib/utils';

export const ParentHomework = () => {
  const { student } = useAuthStore();
  const [selected, setSelected] = useState<typeof mockAssignments[0] | null>(null);

  const subjectMap = Object.fromEntries(mockSubjects.map(s => [s.id, s]));
  const submissionMap = Object.fromEntries(
    mockSubmissions.filter(s => s.student_id === student?.id).map(s => [s.assignment_id, s])
  );

  const grouped = mockAssignments.reduce<Record<string, typeof mockAssignments>>((acc, a) => {
    const subj = subjectMap[a.subject_id]?.name || 'Other';
    if (!acc[subj]) acc[subj] = [];
    acc[subj].push(a);
    return acc;
  }, {});

  return (
    <div className="pb-6">
      <PortalHeader color="#534AB7" title="Homework & Assignments" subtitle={student?.full_name} />

      <div className="px-4 mt-4 space-y-4">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Pending', count: mockAssignments.length - Object.keys(submissionMap).length, color: '#EF9F27', icon: Clock },
            { label: 'Submitted', count: Object.keys(submissionMap).length, color: '#1D9E75', icon: CheckCircle },
            { label: 'Overdue', count: 1, color: '#E24B4A', icon: AlertCircle },
          ].map(s => (
            <Card key={s.label} padding="sm" className="text-center">
              <s.icon size={18} style={{ color: s.color }} className="mx-auto mb-1" />
              <p className="text-xl font-bold font-display" style={{ color: s.color }}>{s.count}</p>
              <p className="text-[10px] text-brand-text-secondary">{s.label}</p>
            </Card>
          ))}
        </div>

        {Object.entries(grouped).map(([subject, assignments]) => (
          <div key={subject}>
            <h3 className="text-sm font-semibold text-brand-text-primary mb-2 font-display flex items-center gap-2">
              <BookOpen size={14} className="text-brand-purple" /> {subject}
            </h3>
            <div className="space-y-2">
              {assignments.map((a, i) => {
                const sub = submissionMap[a.id];
                const due = getDueDateLabel(a.due_at);
                return (
                  <motion.div key={a.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                    <Card hover onClick={() => setSelected(a)} padding="sm">
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${sub ? 'bg-brand-teal' : 'bg-brand-amber'}`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-brand-text-primary leading-snug">{a.title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="default" className={`text-[10px] ${due.color}`}>{due.label}</Badge>
                            <Badge variant={a.assessment_type === 'exam' ? 'danger' : 'default'}>{a.assessment_type}</Badge>
                          </div>
                          {sub && (
                            <p className="text-[10px] text-brand-teal mt-1 flex items-center gap-1">
                              <CheckCircle size={10} /> Submitted · {sub.is_late ? 'Late' : 'On time'}
                              {sub.score !== undefined && ` · ${sub.score}/${a.max_score}`}
                            </p>
                          )}
                        </div>
                        <span className="text-[10px] text-brand-text-secondary flex-shrink-0">{a.max_score} marks</span>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.title}>
        <div className="p-5 space-y-3">
          {selected && (
            <>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="default" className={getDueDateLabel(selected.due_at).color}>{getDueDateLabel(selected.due_at).label}</Badge>
                <Badge variant="purple" className="capitalize">{selected.assessment_type}</Badge>
                <Badge variant="default">{selected.max_score} marks</Badge>
              </div>
              <p className="text-sm text-brand-text-secondary">{selected.description}</p>
              <div className="flex items-center gap-2 text-xs text-brand-text-secondary">
                <Calendar size={12} /> Due: {formatDateTime(selected.due_at)}
              </div>
              {selected.attachments.map((att, i) => (
                <div key={i} className="flex items-center gap-2 p-2.5 bg-[#F8F7FF] rounded-xl">
                  <Download size={14} className="text-brand-purple" />
                  <span className="text-xs text-brand-text-primary flex-1">{att.name}</span>
                  <button className="text-xs text-brand-purple hover:underline">Download</button>
                </div>
              ))}
              {submissionMap[selected.id] && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                  <p className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
                    <CheckCircle size={14} /> {student?.full_name} submitted this assignment
                  </p>
                  {submissionMap[selected.id].score !== undefined && (
                    <p className="text-xs text-emerald-700 mt-1">Score: {submissionMap[selected.id].score}/{selected.max_score}</p>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </Modal>
    </div>
  );
};
