import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, AlertTriangle, Download, Send, Upload, Flag } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Avatar } from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockStudents, mockAssignments, mockSubmissions, mockSubjects } from '@/lib/mockData';
import { getScoreColor } from '@/lib/utils';

export const TeacherMarkbook = () => {
  const { user } = useAuthStore();
  const [selectedAssign, setSelectedAssign] = useState(mockAssignments[0].id);
  const [markingStudent, setMarkingStudent] = useState<string | null>(null);
  const [scores, setScores] = useState<Record<string, { score: string; feedback: string }>>({});
  const [showNotify, setShowNotify] = useState(false);
  const color = '#1D9E75';

  const assignment = mockAssignments.find(a => a.id === selectedAssign)!;
  const subject = mockSubjects.find(s => s.id === assignment?.subject_id);

  const getSubmission = (studentId: string) =>
    mockSubmissions.find(s => s.assignment_id === selectedAssign && s.student_id === studentId);

  const handleSaveScore = (studentId: string) => {
    const data = scores[studentId];
    if (!data?.score) { toast.error('Enter a score'); return; }
    toast.success(`Score saved for ${mockStudents.find(s => s.id === studentId)?.full_name}`);
    setMarkingStudent(null);
  };

  const submittedCount = mockStudents.filter(s => getSubmission(s.id)).length;
  const classAvg = Math.round(mockSubmissions.filter(s => s.assignment_id === selectedAssign && s.score != null)
    .reduce((sum, s, _, arr) => sum + (s.score || 0) / arr.length, 0));

  return (
    <div className="pb-6">
      <PortalHeader color={color} title="Markbook" />

      <div className="px-4 mt-4 space-y-4">
        {/* Assignment selector */}
        <Select
          label="Assessment"
          value={selectedAssign}
          onChange={e => setSelectedAssign(e.target.value)}
          options={mockAssignments.filter(a => a.teacher_id === user?.id).map(a => ({ value: a.id, label: a.title }))}
        />

        {/* Summary */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Submitted', value: submittedCount, total: mockStudents.length, color },
            { label: 'Marked', value: mockSubmissions.filter(s => s.assignment_id === selectedAssign && s.score != null).length, total: mockStudents.length, color: '#534AB7' },
            { label: 'Class Avg', value: classAvg ? `${classAvg}%` : '—', color: '#185FA5' },
          ].map((s, i) => (
            <Card key={i} padding="sm" className="text-center">
              <p className="text-xl font-bold font-display" style={{ color: s.color }}>{s.value}{s.total ? `/${s.total}` : ''}</p>
              <p className="text-[10px] text-brand-text-secondary">{s.label}</p>
            </Card>
          ))}
        </div>

        {/* Student list */}
        <div className="space-y-2">
          {mockStudents.map((student, i) => {
            const sub = getSubmission(student.id);
            const localScore = scores[student.id];
            return (
              <motion.div key={student.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card>
                  <div className="flex items-center gap-3">
                    <Avatar name={student.full_name} size="md" color={color} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-brand-text-primary">{student.full_name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        {sub ? (
                          <>
                            <CheckCircle size={11} className="text-brand-teal" />
                            <span className="text-[10px] text-brand-teal">{sub.is_late ? 'Late' : 'Submitted'}</span>
                          </>
                        ) : (
                          <>
                            <Clock size={11} className="text-brand-amber" />
                            <span className="text-[10px] text-brand-amber">Not submitted</span>
                          </>
                        )}
                      </div>
                    </div>
                    {sub?.score != null ? (
                      <div className="text-right">
                        <p className={`text-lg font-bold font-display ${getScoreColor(sub.score)}`}>{sub.score}</p>
                        <p className="text-[10px] text-brand-text-secondary">/{assignment?.max_score}</p>
                      </div>
                    ) : (
                      <Button size="sm" color={color} onClick={() => setMarkingStudent(student.id)}>Mark</Button>
                    )}
                  </div>
                  {sub?.score != null && (
                    <div className="mt-2">
                      <ProgressBar value={sub.score} max={assignment?.max_score} useScoreColor height="xs" />
                    </div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <Button variant="outline" size="sm" leftIcon={<Download size={14} />} className="flex-1 text-brand-teal border-brand-teal" onClick={() => toast.success('Exporting markbook...')}>
            Export CSV
          </Button>
          <Button size="sm" leftIcon={<Send size={14} />} color={color} className="flex-1" onClick={() => setShowNotify(true)}>
            Notify Parents
          </Button>
        </div>
      </div>

      {/* Mark modal */}
      <Modal isOpen={!!markingStudent} onClose={() => setMarkingStudent(null)}
        title={`Mark: ${mockStudents.find(s => s.id === markingStudent)?.full_name}`}>
        <div className="p-5 space-y-4">
          <div className="bg-[#F8F7FF] rounded-xl p-3 text-sm">
            <p className="font-medium text-brand-text-primary">{assignment?.title}</p>
            <p className="text-brand-text-secondary text-xs mt-0.5">Max score: {assignment?.max_score}</p>
          </div>
          <Input
            label="Score"
            type="number"
            min={0}
            max={assignment?.max_score}
            placeholder={`0–${assignment?.max_score}`}
            value={scores[markingStudent!]?.score || ''}
            onChange={e => setScores(s => ({ ...s, [markingStudent!]: { ...s[markingStudent!], score: e.target.value } }))}
          />
          <div>
            <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Feedback (optional)</label>
            <textarea
              className="w-full rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple"
              rows={3}
              placeholder="Write feedback for this learner..."
              value={scores[markingStudent!]?.feedback || ''}
              onChange={e => setScores(s => ({ ...s, [markingStudent!]: { ...s[markingStudent!], feedback: e.target.value } }))}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" className="flex-1" leftIcon={<Flag size={14} />}
              onClick={() => { toast('Student flagged for academic concern'); setMarkingStudent(null); }}>
              Flag concern
            </Button>
            <Button className="flex-1" color={color} onClick={() => handleSaveScore(markingStudent!)}>Save Score</Button>
          </div>
        </div>
      </Modal>

      {/* Notify modal */}
      <Modal isOpen={showNotify} onClose={() => setShowNotify(false)} title="Notify Parents of Results">
        <div className="p-5 space-y-3">
          <p className="text-sm text-brand-text-secondary">This will send a push notification to all parents of Grade 9B learners with the results for "{assignment?.title}".</p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800">
            <strong>30 parents</strong> will receive a notification.
          </div>
          <Button color={color} className="w-full" leftIcon={<Send size={16} />}
            onClick={() => { toast.success('Notifications sent to all parents!'); setShowNotify(false); }}>
            Send Notifications
          </Button>
        </div>
      </Modal>
    </div>
  );
};
