import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertTriangle, Download, Library, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockSubjects, getResultsForStudent, getSubjectAverage } from '@/lib/mockData';
import { getScoreColor, getScoreBarColor, getGradeSymbol } from '@/lib/utils';
import toast from 'react-hot-toast';

export const StudentResults = () => {
  const { student } = useAuthStore();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState<string | null>(null);
  const color = '#D85A30';

  const results = getResultsForStudent(student?.id || '');
  const subjectSummaries = mockSubjects.map(subj => {
    const subResults = results.filter(r => r.subject_id === subj.id);
    return { subj, results: subResults, avg: getSubjectAverage(subResults) };
  }).filter(s => s.results.length > 0);

  const overall = subjectSummaries.length
    ? Math.round(subjectSummaries.reduce((s, x) => s + x.avg, 0) / subjectSummaries.length) : 0;

  const chartData = subjectSummaries.map(({ subj, avg }) => ({
    name: subj.name.split(' ')[0], avg, fill: getScoreBarColor(avg),
  }));

  return (
    <div className="pb-6">
      <PortalHeader color={color} title="My Results" subtitle={`Term 2 · ${student?.grade}${student?.class_name}`} />

      <div className="px-4 mt-4 space-y-4">
        {/* Summary */}
        <Card className="text-center" style={{ background: `linear-gradient(135deg, ${color}, #e8713f)` }}>
          <p className="text-white/80 text-sm">Overall Average</p>
          <p className="text-5xl font-bold font-display text-white">{overall}%</p>
          <p className="text-white/80 text-sm mt-1">{getGradeSymbol(overall)}</p>
        </Card>

        {/* Bar chart */}
        <Card>
          <p className="text-sm font-semibold text-brand-text-primary mb-3 font-display">Subject Comparison</p>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={chartData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#6B6B8A' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#6B6B8A' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Bar dataKey="avg" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, i) => (
                  <motion.rect key={i} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Subject list */}
        <div className="space-y-2">
          {subjectSummaries.map(({ subj, results: subResults, avg }, i) => (
            <motion.div key={subj.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
              <Card>
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => setExpanded(e => e === subj.id ? null : subj.id)}>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-semibold text-brand-text-primary">{subj.name}</p>
                      <div className="flex items-center gap-2">
                        {avg < 50 && <AlertTriangle size={13} className="text-brand-danger" />}
                        <span className={`text-sm font-bold ${getScoreColor(avg)}`}>{avg}%</span>
                        {expanded === subj.id ? <ChevronUp size={14} className="text-brand-text-secondary" /> : <ChevronDown size={14} className="text-brand-text-secondary" />}
                      </div>
                    </div>
                    <ProgressBar value={avg} useScoreColor height="sm" />
                  </div>
                </div>
                {expanded === subj.id && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 pt-3 border-t border-gray-100 space-y-2">
                    {subResults.map(r => (
                      <div key={r.id} className="bg-gray-50 rounded-xl p-3">
                        <div className="flex justify-between items-center">
                          <p className="text-xs font-medium text-brand-text-primary">{r.assessment_name}</p>
                          <span className={`text-sm font-bold ${getScoreColor(r.percentage)}`}>{r.percentage.toFixed(0)}%</span>
                        </div>
                        {r.teacher_comment && <p className="text-xs italic text-brand-text-secondary mt-1">"{r.teacher_comment}"</p>}
                        {r.is_flagged && (
                          <div className="flex items-center gap-1.5 mt-1.5">
                            <AlertTriangle size={11} className="text-brand-danger" />
                            <p className="text-[10px] text-brand-danger">{r.flag_reason}</p>
                          </div>
                        )}
                      </div>
                    ))}
                    {avg < 60 && (
                      <Button variant="ghost" size="sm" leftIcon={<Library size={13} />} className="w-full text-brand-teal"
                        onClick={() => navigate('/student/library')}>
                        View study materials for {subj.name}
                      </Button>
                    )}
                  </motion.div>
                )}
              </Card>
            </motion.div>
          ))}
        </div>

        <Button variant="outline" size="lg" className="w-full border-[#D85A30] text-[#D85A30]"
          leftIcon={<Download size={16} />} onClick={() => toast.success('Generating report card...')}>
          Download Report Card
        </Button>
      </div>
    </div>
  );
};
