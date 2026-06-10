import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { TrendingUp, BookOpen, UserCheck, ChevronRight, MessageCircle, CreditCard, AlertTriangle } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { AIAssistantButton } from '@/components/shared/AIAssistantButton';
import { PortalHeader } from '@/components/layout/PortalHeader';
import {
  mockBulletins, mockAssignments, mockResults, mockPayments, mockStudents,
  mockLinks, getResultsForStudent, getSubjectAverage, getAttendanceRate
} from '@/lib/mockData';
import { timeAgo, formatCurrency } from '@/lib/utils';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } };

export const ParentHome = () => {
  const { user, student, school } = useAuthStore();
  const navigate = useNavigate();
  const color = '#534AB7';

  // Get all children for this parent
  const children = mockLinks
    .filter(l => l.parent_id === user?.id)
    .map(l => mockStudents.find(s => s.id === l.student_id)!)
    .filter(Boolean);

  const [activeChild, setActiveChild] = useState(children[0] || student);
  const results = getResultsForStudent(activeChild?.id || '');
  const termAvg = getSubjectAverage(results);
  const attendanceRate = getAttendanceRate(activeChild?.id || '');
  const pendingHomework = mockAssignments.filter(a => a.class_id === 'class-9b').length;
  const overduePayments = mockPayments.filter(p => p.parent_id === user?.id && p.status === 'overdue');

  const activityFeed = [
    ...results.slice(-2).map(r => ({ type: 'result', title: `New result: ${r.assessment_name}`, subtitle: `${r.percentage}% · ${r.academic_year}`, time: r.created_at, icon: TrendingUp, color: '#534AB7' })),
    { type: 'assignment', title: 'Algebra Problem Set due Friday', subtitle: 'Mathematics · Due 23 May', time: '2025-05-19T10:00:00Z', icon: BookOpen, color: '#185FA5' },
    { type: 'payment', title: 'Term 2 fees overdue', subtitle: formatCurrency(6800), time: '2025-05-05T09:00:00Z', icon: CreditCard, color: '#E24B4A' },
    ...mockBulletins.slice(0, 2).map(b => ({ type: 'bulletin', title: b.title, subtitle: timeAgo(b.created_at), time: b.created_at, icon: MessageCircle, color: '#1D9E75' })),
  ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());

  return (
    <div className="pb-6 min-h-screen">
      {/* Header */}
      <PortalHeader
        color={color}
        title={`Good morning, ${user?.full_name.split(' ')[0]}! 👋`}
        subtitle={`Today is ${format(new Date(), 'EEEE, d MMMM yyyy')}`}
        rightContent={
          <Avatar name={user?.full_name || ''} size="md" color={color} className="border-2 border-white/40" />
        }
      />

      <div className="px-4 space-y-4 mt-4">
        {/* Child switcher */}
        {children.length > 1 && (
          <motion.div variants={fadeUp} initial="hidden" animate="visible" className="flex gap-2">
            {children.map(child => (
              <button
                key={child.id}
                onClick={() => setActiveChild(child)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${activeChild?.id === child.id ? 'bg-brand-purple text-white shadow-sm' : 'bg-white text-brand-text-secondary border border-gray-100'}`}
              >
                <Avatar name={child.full_name} size="xs" />
                {child.full_name.split(' ')[0]}
              </button>
            ))}
          </motion.div>
        )}

        {/* Child card */}
        {activeChild && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="bg-gradient-to-br from-[#534AB7] to-[#6B5FCC] text-white" padding="md">
              <div className="flex items-center gap-3">
                <Avatar name={activeChild.full_name} size="lg" className="border-2 border-white/40" />
                <div className="flex-1">
                  <h2 className="font-bold text-lg font-display">{activeChild.full_name}</h2>
                  <p className="text-white/80 text-sm">Grade {activeChild.grade}{activeChild.class_name} · {school?.name}</p>
                  <p className="text-white/60 text-xs mt-0.5">Learner No: {activeChild.learner_number}</p>
                </div>
                {overduePayments.length > 0 && (
                  <div className="w-8 h-8 bg-brand-danger rounded-xl flex items-center justify-center">
                    <AlertTriangle size={16} className="text-white" />
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Stats row */}
        <motion.div variants={stagger} initial="hidden" animate="visible" className="grid grid-cols-3 gap-3">
          {[
            { label: 'Term Avg', value: `${termAvg}%`, icon: TrendingUp, trend: '+4%', color: '#534AB7', link: '/parent/results' },
            { label: 'Homework', value: `${pendingHomework}`, icon: BookOpen, trend: 'due', color: '#185FA5', link: '/parent/homework' },
            { label: 'Attendance', value: `${attendanceRate}%`, icon: UserCheck, trend: 'this week', color: '#1D9E75', link: '/parent' },
          ].map((stat, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Card hover onClick={() => navigate(stat.link)} padding="sm" className="text-center">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mx-auto mb-1.5" style={{ backgroundColor: `${stat.color}15` }}>
                  <stat.icon size={16} style={{ color: stat.color }} />
                </div>
                <p className="text-xl font-bold font-display" style={{ color: stat.color }}>{stat.value}</p>
                <p className="text-[10px] text-brand-text-secondary">{stat.label}</p>
                <p className="text-[10px]" style={{ color: stat.color }}>{stat.trend}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Overdue payment alert */}
        {overduePayments.length > 0 && (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
            <Card onClick={() => navigate('/parent/payments')} hover className="bg-red-50 border-red-200 border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-danger rounded-xl flex items-center justify-center flex-shrink-0">
                  <CreditCard size={18} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-brand-danger">Payment Overdue</p>
                  <p className="text-xs text-brand-text-secondary">Term 2 fees · {formatCurrency(6800)} due</p>
                </div>
                <ChevronRight size={16} className="text-brand-danger" />
              </div>
            </Card>
          </motion.div>
        )}

        {/* Activity feed */}
        <div>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-3 font-display">Today's Activity</h3>
          <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-2">
            {activityFeed.slice(0, 5).map((item, i) => (
              <motion.div key={i} variants={fadeUp}>
                <Card hover padding="sm">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${item.color}15` }}>
                      <item.icon size={15} style={{ color: item.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-brand-text-primary truncate">{item.title}</p>
                      <p className="text-xs text-brand-text-secondary">{item.subtitle}</p>
                    </div>
                    <span className="text-[10px] text-brand-text-secondary flex-shrink-0">{timeAgo(item.time)}</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bulletins */}
        <div>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-3 font-display">School Notices</h3>
          <div className="space-y-2">
            {mockBulletins.map((b, i) => (
              <motion.div key={b.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                <Card hover padding="sm">
                  <div className="flex gap-3">
                    {b.is_emergency && <span className="w-2 h-2 bg-brand-danger rounded-full flex-shrink-0 mt-1.5 animate-pulse" />}
                    <div className="flex-1">
                      <p className="text-sm font-medium text-brand-text-primary leading-snug">{b.title}</p>
                      <p className="text-xs text-brand-text-secondary mt-0.5 line-clamp-2">{b.body}</p>
                      <p className="text-[10px] text-brand-text-secondary mt-1">{timeAgo(b.created_at)}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Assistant Button */}
        <div className="flex justify-center pt-2 pb-4">
          <AIAssistantButton />
        </div>
      </div>
    </div>
  );
};
