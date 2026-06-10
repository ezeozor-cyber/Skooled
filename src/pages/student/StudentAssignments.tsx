import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, CheckCircle, Clock, FileText, AlertCircle, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockAssignments, mockSubmissions, mockSubjects } from '@/lib/mockData';
import { getDueDateLabel, formatDateTime } from '@/lib/utils';
import type { Assignment } from '@/types';

const DRAFTS_KEY = 'skooled_drafts';

export const StudentAssignments = () => {
  const { student } = useAuthStore();
  const color = '#D85A30';
  const [selected, setSelected] = useState<Assignment | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [files, setFiles] = useState<string[]>([]);
  const [late_note, setLateNote] = useState('');
  const [drafts, setDrafts] = useState<Record<string, string>>(() => {
    try { return JSON.parse(localStorage.getItem(DRAFTS_KEY) || '{}'); } catch { return {}; }
  });

  const submittedIds = new Set(mockSubmissions.filter(s => s.student_id === student?.id).map(s => s.assignment_id));

  const saveDraft = (id: string, value: string) => {
    const updated = { ...drafts, [id]: value };
    setDrafts(updated);
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(updated));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1500));
    setSubmitting(false);
    setSuccess(true);
    if (selected) saveDraft(selected.id, '');
    toast.success('Assignment submitted successfully!');
    // SUPABASE_STORAGE: Upload files to supabase.storage.from('assignments').upload(path, file)
  };

  return (
    <div className="pb-6">
      <PortalHeader color={color} title="Assignments" subtitle={`${student?.grade}${student?.class_name}`} />

      <div className="px-4 mt-4 space-y-3">
        {mockAssignments.map((a, i) => {
          const isSubmitted = submittedIds.has(a.id);
          const subj = mockSubjects.find(s => s.id === a.subject_id);
          const due = getDueDateLabel(a.due_at);
          const sub = mockSubmissions.find(s => s.assignment_id === a.id && s.student_id === student?.id);
          return (
            <motion.div key={a.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
              <Card hover onClick={() => { setSelected(a); setSuccess(false); setFiles([]); }}>
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${isSubmitted ? 'bg-emerald-50' : 'bg-[#fff7f5]'}`}>
                    {isSubmitted ? <CheckCircle size={18} className="text-brand-teal" /> : <FileText size={18} style={{ color }} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-brand-text-primary leading-snug">{a.title}</p>
                    <p className="text-xs text-brand-text-secondary">{subj?.name} · {a.max_score} marks</p>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <Badge variant="default" className={`text-[10px] ${due.color}`}>{due.label}</Badge>
                      {isSubmitted && <Badge variant="success" className="text-[10px]">Submitted {sub?.is_late ? '(late)' : ''}</Badge>}
                      {sub?.score != null && <Badge variant="purple" className="text-[10px]">{sub.score}/{a.max_score}</Badge>}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.title || ''} size="lg">
        <div className="p-5 space-y-4">
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center space-y-3">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle size={32} className="text-brand-teal" />
                </div>
                <p className="font-semibold text-brand-text-primary">Submitted Successfully!</p>
                <p className="text-xs text-brand-text-secondary">Timestamp: {formatDateTime(new Date().toISOString())}</p>
                <Button color={color} onClick={() => setSelected(null)}>Done</Button>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {selected && (
                  <>
                    <div className="flex gap-2">
                      <Badge variant="default" className={getDueDateLabel(selected.due_at).color}>{getDueDateLabel(selected.due_at).label}</Badge>
                      <Badge variant="default" className="capitalize">{selected.assessment_type}</Badge>
                      <Badge variant="default">{selected.max_score} marks</Badge>
                    </div>
                    {selected.description && <p className="text-sm text-brand-text-secondary">{selected.description}</p>}

                    {/* File upload zone */}
                    <div>
                      <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Submit Your Work</label>
                      <div
                        className="border-2 border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer hover:border-[#D85A30]"
                        style={{ borderColor: files.length ? '#D85A30' : '#e5e7eb' }}
                        onClick={() => {
                          const fake = ['my_assignment.pdf', 'workings.pdf'][Math.floor(Math.random() * 2)];
                          setFiles(f => [...f, fake]);
                        }}
                      >
                        <Upload size={24} className="mx-auto mb-2 text-brand-text-secondary" />
                        <p className="text-sm text-brand-text-secondary">Click to add files</p>
                        <p className="text-xs text-brand-text-secondary mt-0.5">PDF, Word, images, ZIP · Max 50MB</p>
                      </div>
                      {files.map((f, i) => (
                        <div key={i} className="flex items-center gap-2 mt-2 p-2.5 bg-[#fff7f5] rounded-xl">
                          <FileText size={14} style={{ color }} />
                          <span className="text-xs flex-1 text-brand-text-primary">{f}</span>
                          <button onClick={() => setFiles(fs => fs.filter((_, j) => j !== i))}><X size={14} className="text-brand-text-secondary" /></button>
                        </div>
                      ))}
                    </div>

                    {/* Late note */}
                    <div>
                      <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Late submission note (optional)</label>
                      <textarea
                        className="w-full rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm resize-none focus:outline-none"
                        rows={2}
                        placeholder="Reason for late submission..."
                        value={late_note}
                        onChange={e => { setLateNote(e.target.value); saveDraft(selected.id, e.target.value); }}
                      />
                    </div>

                    {submittedIds.has(selected.id) ? (
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center gap-2">
                        <CheckCircle size={16} className="text-brand-teal" />
                        <p className="text-sm text-emerald-800">You have already submitted this assignment.</p>
                      </div>
                    ) : (
                      <Button
                        color={color}
                        className="w-full"
                        isLoading={submitting}
                        disabled={files.length === 0}
                        onClick={handleSubmit}
                        leftIcon={<Upload size={16} />}
                      >
                        {files.length === 0 ? 'Add files to submit' : 'Submit Assignment'}
                      </Button>
                    )}
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Modal>
    </div>
  );
};
