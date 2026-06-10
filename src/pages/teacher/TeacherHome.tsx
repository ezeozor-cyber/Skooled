import { useState } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { ClipboardList, MessageCircle, AlertCircle, Plus, Users, BarChart2, BookOpen } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockTimetable, mockAssignments, mockAttendance, mockMessages } from '@/lib/mockData';
import { useNavigate } from 'react-router-dom';

const currentPeriod = 3;

export const TeacherHome = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const color = '#1D9E75';

  const pendingMark = mockAssignments.filter(a => a.teacher_id === user?.id).length;
  const unreadMessages = mockMessages.filter(m => m.recipient_id === user?.id && !m.is_read).length;
  const absentToday = mockAttendance.filter(a => a.date === '2025-05-22' && a.status === 'absent').length;

  return (
    <div className="pb-6">
      <PortalHeader
        color={color}
        title={`Good morning, ${user?.full_name.split('.').pop()?.trim() || user?.full_name.split(' ')[0]}! 👋`}
        subtitle={`${format(new Date(), 'EEEE, d MMMM yyyy')}`}
        rightContent={<Avatar name={user?.full_name || ''} size="md" color={color} className="border-2 border-white/40" />}
      />

      <div className="px-4 mt-4 space-y-4">
        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'To Mark', count: pendingMark, icon: BarChart2, color: '#1D9E75', link: '/teacher/markbook' },
            { label: 'Messages', count: unreadMessages, icon: MessageCircle, color: '#534AB7', link: '/teacher/messages' },
            { label: 'Absent', count: absentToday, icon: AlertCircle, color: '#E24B4A', link: '/teacher/register' },
          ].map(s => (
            <Card key={s.label} hover onClick={() => navigate(s.link)} padding="sm" className="text-center">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center mx-auto mb-1.5" style={{ backgroundColor: `${s.color}15` }}>
                <s.icon size={16} style={{ color: s.color }} />
              </div>
              <p className="text-2xl font-bold font-display" style={{ color: s.color }}>{s.count}</p>
              <p className="text-[10px] text-brand-text-secondary">{s.label}</p>
            </Card>
          ))}
        </div>

        {/* Today's timetable */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-brand-text-primary font-display">Today's Timetable</h3>
            <span className="text-xs text-brand-text-secondary">{format(new Date(), 'EEEE')}</span>
          </div>
          <div className="space-y-2">
            {mockTimetable.map(period => {
              const isCurrent = period.period === currentPeriod;
              return (
                <div key={period.period}
                  className={`flex items-center gap-3 p-2.5 rounded-xl transition-all ${isCurrent ? 'bg-emerald-50 border border-emerald-200' : 'hover:bg-gray-50'}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${isCurrent ? 'bg-brand-teal text-white' : 'bg-gray-100 text-brand-text-secondary'}`}>
                    {period.period}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${isCurrent ? 'text-brand-teal' : 'text-brand-text-primary'}`}>
                      {period.subject}
                      {period.class && ` · ${period.class}`}
                    </p>
                    <p className="text-[10px] text-brand-text-secondary">{period.time}{period.room && ` · Room ${period.room}`}</p>
                  </div>
                  {isCurrent && (
                    <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.5, repeat: Infinity }}
                      className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-brand-teal rounded-full" />
                      <span className="text-xs text-brand-teal font-medium">NOW</span>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Action tray */}
        <div>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-3 font-display">Action Required</h3>
          <div className="space-y-2">
            {[
              { icon: BarChart2, title: `${pendingMark} assignments to mark`, sub: 'Algebra Problem Set · Photosynthesis Research', color: '#1D9E75', link: '/teacher/markbook' },
              { icon: MessageCircle, title: `${unreadMessages} unread messages`, sub: 'Nomsa Molefe · 3 hours ago', color: '#534AB7', link: '/teacher/messages' },
              { icon: ClipboardList, title: `${absentToday} unexplained absences`, sub: 'Amahle Mokoena · Today', color: '#E24B4A', link: '/teacher/register' },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <Card hover onClick={() => navigate(item.link)} padding="sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${item.color}15` }}>
                      <item.icon size={18} style={{ color: item.color }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-brand-text-primary">{item.title}</p>
                      <p className="text-xs text-brand-text-secondary">{item.sub}</p>
                    </div>
                    <Badge variant="warning">!</Badge>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick compose */}
        <Button
          className="w-full bg-brand-teal text-white"
          size="lg"
          leftIcon={<Plus size={18} />}
          onClick={() => navigate('/teacher/assignments')}
        >
          Create Assignment or Bulletin
        </Button>
      </div>
    </div>
  );
};
