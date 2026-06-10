import { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertTriangle, Download, MessageCircle, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockSubjects, getResultsForStudent } from '@/lib/mockData';
import { getScoreColor, getScoreBarColor, getGradeSymbol } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export const ParentResults = () => {
  const { student } = useAuthStore();
  const navigate = useNavigate();
  const [term, setTerm] = useState(2);
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);

  const allResults = getResultsForStudent(student?.id || '');
  const termResults = allResults.filter(r => r.term === term);

  const subjectSummaries = mockSubjects.map(subj => {
    const results = termResults.filter(r => r.subject_id === subj.id);
    const avg = results.length ? Math.round(results.reduce((s, r) => s + r.percentage, 0) / results.length) : 0;
    return { subj, results, avg };
  }).filter(s => s.results.length > 0);

  const overallAvg = subjectSummaries.length
    ? Math.round(subjectSummaries.reduce((s, x) => s + x.avg, 0) / subjectSummaries.length)
    : 0;

  const atRisk = subjectSummaries.filter(s => s.avg < 50);

  // Trend data
  const trendData = [
    { name: 'Week 1', avg: 65 }, { name: 'Week 2', avg: 68 }, { name: 'Week 3', avg: 72 },
    { name: 'Week 4', avg: 70 }, { name: 'Week 5', avg: 74 }, { name: 'Week 6', avg: overallAvg },
  ];

  const handleDownloadReportCard = () => {
    toast.success('Generating report card PDF...');
    setTimeout(() => toast.success('Report card downloaded!'), 1500);
  };

  return (
    <div className="pb-6">
      <PortalHeader color="#534AB7" title="Academic Results" subtitle={student?.full_name} />

      <div className="px-4 mt-4 space-y-4">
        {/* Term selector */}
        <div className="flex gap-2">
          {[1, 2, 3, 4].map(t => (
            <button key={t} onClick={() => setTerm(t)}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${term === t ? 'bg-brand-purple text-white shadow-sm' : 'bg-white text-brand-text-secondary border border-gray-100'}`}>
              Term {t}
            </button>
          ))}
        </div>

        {/* Overall summary */}
        <Card className="bg-gradient-to-br from-brand-purple to-[#6B5FCC] text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Term {term} Average</p>
              <p className="text-4xl font-bold font-display">{overallAvg}%</p>
              <p className="text-white/80 text-sm mt-0.5">{getGradeSymbol(overallAvg)}</p>
            </div>
            <div className="text-right">
              <p className="text-white/80 text-xs mb-1">{subjectSummaries.length} subjects</p>
              {atRisk.length > 0 && (
                <Badge variant="danger" className="bg-white/20 text-white border-white/30">
                  {atRisk.length} at risk
                </Badge>
              )}
            </div>
          </div>
        </Card>

        {/* At-risk alert */}
        {atRisk.length > 0 && (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="bg-red-50 border border-red-200">
              <div className="flex items-start gap-3">
                <AlertTriangle size={18} className="text-brand-danger flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-brand-danger">Academic Support Needed</p>
                  <p className="text-xs text-brand-text-secondary mt-0.5">
                    {atRisk.map(s => s.subj.name).join(', ')} {atRisk.length === 1 ? 'is' : 'are'} below the pass mark (50%). Consider booking extra lessons.
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Trend chart */}
        <Card>
          <p className="text-sm font-semibold text-brand-text-primary mb-3 font-display">Performance Trend</p>
          <ResponsiveContainer width="100%" height={140}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#6B6B8A' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#6B6B8A' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Line type="monotone" dataKey="avg" stroke="#534AB7" strokeWidth={2.5} dot={{ r: 4, fill: '#534AB7' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Subject results */}
        <div>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-3 font-display">Subject Results</h3>
          <div className="space-y-2">
            {subjectSummaries.map(({ subj, results, avg }, i) => (
              <motion.div key={subj.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card>
                  <div
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => setExpandedSubject(expandedSubject === subj.id ? null : subj.id)}
                  >
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-semibold text-brand-text-primary">{subj.name}</p>
                        <div className="flex items-center gap-2">
                          {avg < 50 && <AlertTriangle size={14} className="text-brand-danger" />}
                          <span className={`text-sm font-bold ${getScoreColor(avg)}`}>{avg}%</span>
                          {expandedSubject === subj.id ? <ChevronUp size={14} className="text-brand-text-secondary" /> : <ChevronDown size={14} className="text-brand-text-secondary" />}
                        </div>
                      </div>
                      <ProgressBar value={avg} useScoreColor height="sm" animated />
                      <p className="text-[10px] text-brand-text-secondary mt-1">{getGradeSymbol(avg)}</p>
                    </div>
                  </div>

                  {expandedSubject === subj.id && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="mt-3 pt-3 border-t border-gray-100 space-y-2">
                      {results.map(r => (
                        <div key={r.id} className="bg-gray-50 rounded-xl p-3">
                          <div className="flex items-center justify-between">
                            <p className="text-xs font-medium text-brand-text-primary">{r.assessment_name}</p>
                            <span className={`text-sm font-bold ${getScoreColor(r.percentage)}`}>{r.percentage.toFixed(0)}%</span>
                          </div>
                          <p className="text-[10px] text-brand-text-secondary capitalize">{r.assessment_type}</p>
                          {r.teacher_comment && (
                            <p className="text-xs text-brand-text-secondary mt-1 italic">"{r.teacher_comment}"</p>
                          )}
                        </div>
                      ))}
                      <Button
                        variant="ghost"
                        size="sm"
                        leftIcon={<MessageCircle size={14} />}
                        className="w-full text-brand-teal"
                        onClick={() => navigate('/parent/messages')}
                      >
                        Message {subj.name} teacher
                      </Button>
                    </motion.div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Download report card */}
        <Button
          onClick={handleDownloadReportCard}
          variant="outline"
          size="lg"
          className="w-full"
          leftIcon={<Download size={16} />}
        >
          Download Report Card PDF
        </Button>
      </div>
    </div>
  );
};
