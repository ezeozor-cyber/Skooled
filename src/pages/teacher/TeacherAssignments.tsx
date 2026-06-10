import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, ChevronRight, Copy } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockAssignments, mockSubjects, mockSubmissions, mockStudents } from '@/lib/mockData';
import { getDueDateLabel, formatDate } from '@/lib/utils';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

export const TeacherAssignments = () => {
  const { user } = useAuthStore();
  const [tab, setTab] = useState<'active' | 'past'>('active');
  const [showCreate, setShowCreate] = useState(false);
  const [showDetail, setShowDetail] = useState<typeof mockAssignments[0] | null>(null);
  const { register, handleSubmit, reset } = useForm();
  const color = '#1D9E75';

  const myAssignments = mockAssignments.filter(a => a.teacher_id === user?.id);
  const active = myAssignments.filter(a => new Date(a.due_at) >= new Date());
  const past = myAssignments.filter(a => new Date(a.due_at) < new Date());

  const onSubmit = (data: object) => {
    toast.success('Assignment created and published!');
    setShowCreate(false);
    reset();
  };

  const getSubmissionStats = (assignId: string) => {
    const subs = mockSubmissions.filter(s => s.assignment_id === assignId);
    const submitted = subs.length;
    const late = subs.filter(s => s.is_late).length;
    const total = mockStudents.length;
    return { submitted, late, not: total - submitted, total };
  };

  return (
    <div className="pb-6">
      <PortalHeader color={color} title="Assignments" />

      <div className="px-4 mt-4 space-y-4">
        {/* Tabs */}
        <div className="flex bg-white rounded-xl p-1 shadow-sm border border-[rgba(83,74,183,0.1)]">
          {['active', 'past'].map(t => (
            <button key={t} onClick={() => setTab(t as typeof tab)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all capitalize ${tab === t ? 'text-white shadow-sm' : 'text-brand-text-secondary'}`}
              style={tab === t ? { backgroundColor: color } : {}}>
              {t}
            </button>
          ))}
        </div>

        {/* Assignment list */}
        <div className="space-y-3">
          {(tab === 'active' ? active : past).map((a, i) => {
            const stats = getSubmissionStats(a.id);
            const subjName = mockSubjects.find(s => s.id === a.subject_id)?.name;
            const due = getDueDateLabel(a.due_at);
            return (
              <motion.div key={a.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <Card hover onClick={() => setShowDetail(a)}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0 pr-3">
                      <p className="text-sm font-semibold text-brand-text-primary">{a.title}</p>
                      <p className="text-xs text-brand-text-secondary mt-0.5">{subjName} · {a.max_score} marks</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <Badge variant="default" className={`text-[10px] ${due.color}`}>{due.label}</Badge>
                        <Badge variant="default" className="capitalize">{a.assessment_type}</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-brand-text-primary">{stats.submitted}/{stats.total}</p>
                      <p className="text-[10px] text-brand-text-secondary">submitted</p>
                      {stats.late > 0 && <p className="text-[10px] text-brand-amber">{stats.late} late</p>}
                    </div>
                  </div>
                  {/* Mini progress */}
                  <div className="mt-2 flex gap-1 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-brand-teal rounded-full transition-all" style={{ width: `${(stats.submitted / stats.total) * 100}%` }} />
                    <div className="bg-brand-amber rounded-full transition-all" style={{ width: `${(stats.late / stats.total) * 100}%` }} />
                    <div className="bg-gray-200 flex-1 rounded-full" />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <Button color={color} size="lg" className="w-full" leftIcon={<Plus size={18} />} onClick={() => setShowCreate(true)}>
          Create New Assignment
        </Button>
      </div>

      {/* Create modal */}
      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Assignment" size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
          <Input label="Title" placeholder="e.g. Chapter 7 Algebra Problem Set" {...register('title')} />
          <Select label="Subject" options={mockSubjects.map(s => ({ value: s.id, label: s.name }))} {...register('subject_id')} />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Type" options={[
              { value: 'homework', label: 'Homework' }, { value: 'test', label: 'Test' },
              { value: 'exam', label: 'Exam' }, { value: 'project', label: 'Project' }, { value: 'classwork', label: 'Classwork' }
            ]} {...register('assessment_type')} />
            <Input label="Max Score" type="number" defaultValue={100} {...register('max_score')} />
          </div>
          <Input label="Due Date & Time" type="datetime-local" {...register('due_at')} />
          <div>
            <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Instructions</label>
            <textarea className="w-full rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand-purple/30" rows={3} placeholder="Instructions for learners..." {...register('description')} />
          </div>
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:border-brand-teal transition-colors cursor-pointer">
            <p className="text-sm text-brand-text-secondary">Click to attach files</p>
          </div>
          <Button type="submit" color={color} className="w-full">Publish Assignment</Button>
        </form>
      </Modal>

      {/* Detail modal */}
      {showDetail && (
        <Modal isOpen={!!showDetail} onClose={() => setShowDetail(null)} title={showDetail.title} size="lg">
          <div className="p-5 space-y-4">
            {(() => {
              const stats = getSubmissionStats(showDetail.id);
              const pieData = [
                { name: 'Submitted', value: stats.submitted, color: '#1D9E75' },
                { name: 'Late', value: stats.late, color: '#EF9F27' },
                { name: 'Not Submitted', value: stats.not, color: '#e5e7eb' },
              ].filter(d => d.value > 0);
              return (
                <>
                  <ResponsiveContainer width="100%" height={160}>
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                        {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                      </Pie>
                      <Tooltip formatter={(v, n) => [v, n]} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center gap-4">
                    {pieData.map(d => (
                      <div key={d.name} className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                        <span className="text-xs text-brand-text-secondary">{d.name}: {d.value}</span>
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" leftIcon={<Copy size={14} />} className="w-full" onClick={() => toast.success('Assignment duplicated!')}>
                    Duplicate Assignment
                  </Button>
                </>
              );
            })()}
          </div>
        </Modal>
      )}
    </div>
  );
};
