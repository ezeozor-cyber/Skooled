import { motion } from 'framer-motion';
import { format, isToday, isTomorrow, isPast } from 'date-fns';
import { CheckCircle, Clock, AlertCircle, Star, Flame } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockAssignments, mockSubmissions, mockResults, mockBulletins } from '@/lib/mockData';
import { getDueDateLabel, timeAgo } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

const STREAK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const SUBMITTED_DAYS = [true, true, false, true, false];

export const StudentHome = () => {
  const { user, student } = useAuthStore();
  const navigate = useNavigate();
  const color = '#D85A30';

  const mySubmissions = mockSubmissions.filter(s => s.student_id === student?.id);
  const submittedIds = new Set(mySubmissions.map(s => s.assignment_id));
  const pending = mockAssignments.filter(a => !submittedIds.has(a.id));
  const overdue = pending.filter(a => isPast(new Date(a.due_at)));
  const dueToday = pending.filter(a => isToday(new Date(a.due_at)));
  const latestResult = mockResults.filter(r => r.student_id === student?.id).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0];
  const streak = SUBMITTED_DAYS.filter(Boolean).length;
  const points = 240 + streak * 10;

  return (
    <div className="pb-6">
      <PortalHeader
        color={color}
        title={`Hey, ${user?.full_name.split(' ')[0]}! 👋`}
        subtitle={`Grade ${student?.grade}${student?.class_name} · ${format(new Date(), 'EEEE, d MMM')}`}
        rightContent={<Avatar name={user?.full_name || ''} size="md" color={color} className="border-2 border-white/40" />}
      />

      <div className="px-4 mt-4 space-y-4">
        {/* Points & streak */}
        <Card className="bg-gradient-to-br from-[#D85A30] to-[#e8713f] text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Star size={24} className="text-yellow-300 fill-yellow-300" />
              </div>
              <div>
                <p className="text-2xl font-bold font-display">{points}</p>
                <p className="text-white/80 text-sm">Engagement Points</p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end">
                <Flame size={16} className="text-orange-300" />
                <span className="font-bold">{streak}</span>
              </div>
              <p className="text-white/70 text-xs">day streak</p>
            </div>
          </div>
        </Card>

        {/* Weekly streak */}
        <Card>
          <p className="text-sm font-semibold text-brand-text-primary mb-3 font-display">Submission Streak This Week</p>
          <div className="flex gap-2">
            {STREAK_DAYS.map((day, i) => (
              <div key={day} className="flex-1 flex flex-col items-center gap-1">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${SUBMITTED_DAYS[i] ? 'bg-[#D85A30]' : 'bg-gray-100'}`}>
                  {SUBMITTED_DAYS[i] ? <CheckCircle size={16} className="text-white" /> : <span className="w-2 h-2 bg-gray-300 rounded-full" />}
                </div>
                <span className="text-[9px] text-brand-text-secondary">{day}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Priority tasks */}
        <div>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-2 font-display">Priority Tasks</h3>
          <div className="space-y-2">
            {overdue.length > 0 && overdue.map(a => (
              <Card key={a.id} hover onClick={() => navigate('/student/assignments')} className="border border-red-200 bg-red-50">
                <div className="flex items-center gap-2">
                  <AlertCircle size={16} className="text-brand-danger flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-brand-danger">{a.title}</p>
                    <p className="text-xs text-brand-text-secondary">{getDueDateLabel(a.due_at).label}</p>
                  </div>
                </div>
              </Card>
            ))}
            {dueToday.map(a => (
              <Card key={a.id} hover onClick={() => navigate('/student/assignments')} className="border border-amber-200">
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-brand-amber flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-brand-text-primary">{a.title}</p>
                    <p className="text-xs text-brand-amber">Due today</p>
                  </div>
                </div>
              </Card>
            ))}
            {pending.filter(a => !isPast(new Date(a.due_at)) && !isToday(new Date(a.due_at))).map(a => (
              <Card key={a.id} hover onClick={() => navigate('/student/assignments')} padding="sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-brand-teal rounded-full flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-brand-text-primary">{a.title}</p>
                    <p className="text-xs text-brand-text-secondary">{getDueDateLabel(a.due_at).label}</p>
                  </div>
                </div>
              </Card>
            ))}
            {mySubmissions.slice(-2).map(sub => {
              const a = mockAssignments.find(x => x.id === sub.assignment_id);
              return a ? (
                <Card key={sub.id} padding="sm" className="opacity-60">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-brand-teal flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm text-brand-text-secondary line-through">{a.title}</p>
                      <p className="text-xs text-brand-teal">Submitted</p>
                    </div>
                  </div>
                </Card>
              ) : null;
            })}
          </div>
        </div>

        {/* Latest result */}
        {latestResult && (
          <Card hover onClick={() => navigate('/student/results')} className="bg-gradient-to-br from-[#F8F7FF] to-white">
            <p className="text-xs font-medium text-brand-text-secondary mb-1">Latest Result</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-brand-text-primary">{latestResult.assessment_name}</p>
                <p className="text-xs text-brand-text-secondary">{latestResult.academic_year} · Term {latestResult.term}</p>
              </div>
              <p className="text-3xl font-bold font-display text-brand-purple">{latestResult.percentage.toFixed(0)}%</p>
            </div>
          </Card>
        )}

        {/* School notices */}
        <div>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-2 font-display">School Notices</h3>
          {mockBulletins.slice(0, 2).map((b, i) => (
            <motion.div key={b.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.08 }}>
              <Card padding="sm" className="mb-2">
                <p className="text-sm font-medium text-brand-text-primary leading-snug">{b.title}</p>
                <p className="text-xs text-brand-text-secondary mt-0.5 line-clamp-2">{b.body}</p>
                <p className="text-[10px] text-brand-text-secondary mt-1">{timeAgo(b.created_at)}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
