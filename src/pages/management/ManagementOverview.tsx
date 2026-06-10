import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, MessageCircle, CreditCard, TrendingUp, AlertTriangle, Activity } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockStudents, mockPayments, mockBulletins } from '@/lib/mockData';
import { formatCurrency } from '@/lib/utils';

const TREND_DATA = [
  { day: 'Mon', logins: 187 }, { day: 'Tue', logins: 243 },
  { day: 'Wed', logins: 198 }, { day: 'Thu', logins: 221 },
  { day: 'Fri', logins: 256 }, { day: 'Sat', logins: 45 }, { day: 'Sun', logins: 28 },
];

const GRADE_DATA = [
  { grade: 'Gr 8', pct: 72 }, { grade: 'Gr 9', pct: 85 }, { grade: 'Gr 10', pct: 68 },
  { grade: 'Gr 11', pct: 77 }, { grade: 'Gr 12', pct: 91 },
];

const color = '#185FA5';

export const ManagementOverview = () => {
  const { user, school } = useAuthStore();
  const [liveCount, setLiveCount] = useState(34);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCount(n => n + (Math.random() > 0.5 ? 1 : -1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const totalFees = mockPayments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount_zar, 0);
  const outstandingFees = mockPayments.filter(p => p.status !== 'paid').reduce((s, p) => s + p.amount_zar, 0);
  const overdueFees = mockPayments.filter(p => p.status === 'overdue').reduce((s, p) => s + p.amount_zar, 0);

  const kpis = [
    { label: 'Learners Enrolled', value: '487', icon: Users, color: '#185FA5' },
    { label: 'Parent Activation', value: '78%', icon: MessageCircle, color: '#1D9E75' },
    { label: 'Bulletin Open Rate', value: '91%', icon: TrendingUp, color: '#534AB7' },
    { label: 'Fees Collected Today', value: formatCurrency(totalFees), icon: CreditCard, color: '#D85A30' },
  ];

  const actions = [
    { title: `${mockPayments.filter(p => p.status === 'overdue').length} overdue fee accounts`, urgency: 'high', color: '#E24B4A' },
    { title: '2 open disciplinary cases', urgency: 'medium', color: '#EF9F27' },
    { title: '1 pending result not published', urgency: 'low', color: '#185FA5' },
  ];

  return (
    <div className="pb-6">
      <PortalHeader color={color} title={school?.name || 'Management'} subtitle={`Principal: ${user?.full_name}`} />

      <div className="px-4 mt-4 space-y-4 md:px-6">
        {/* KPI cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {kpis.map((kpi, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
              <Card>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${kpi.color}15` }}>
                    <kpi.icon size={18} style={{ color: kpi.color }} />
                  </div>
                  <div>
                    <p className="text-xl font-bold font-display text-brand-text-primary">{kpi.value}</p>
                    <p className="text-xs text-brand-text-secondary">{kpi.label}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Live users */}
        <Card>
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-brand-text-primary font-display">Active Users Right Now</p>
            <div className="flex items-center gap-2">
              <motion.span
                key={liveCount}
                initial={{ scale: 1.3 }}
                animate={{ scale: 1 }}
                className="text-2xl font-bold font-display text-brand-teal"
              >
                {liveCount}
              </motion.span>
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            </div>
          </div>
          <p className="text-xs text-brand-text-secondary mt-0.5">Logged in via Skooled app</p>
        </Card>

        {/* Engagement by grade */}
        <Card>
          <p className="text-sm font-semibold text-brand-text-primary mb-3 font-display">Parent Engagement by Grade</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={GRADE_DATA} layout="vertical" barSize={16}>
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10 }} axisLine={false} />
              <YAxis type="category" dataKey="grade" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={36} />
              <Tooltip formatter={(v) => [`${v}%`, 'Activation']} contentStyle={{ borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="pct" fill={color} radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Weekly trend */}
        <Card>
          <p className="text-sm font-semibold text-brand-text-primary mb-3 font-display">Weekly Login Activity</p>
          <ResponsiveContainer width="100%" height={130}>
            <AreaChart data={TREND_DATA}>
              <defs>
                <linearGradient id="mgmt" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="logins" stroke={color} fill="url(#mgmt)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Action items */}
        <div>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-2 font-display">Action Items</h3>
          <div className="space-y-2">
            {actions.map((a, i) => (
              <Card key={i} padding="sm" className="cursor-pointer hover:shadow-card-hover transition-all">
                <div className="flex items-center gap-3">
                  <AlertTriangle size={16} style={{ color: a.color }} className="flex-shrink-0" />
                  <p className="text-sm text-brand-text-primary flex-1">{a.title}</p>
                  <Badge variant={a.urgency === 'high' ? 'danger' : a.urgency === 'medium' ? 'warning' : 'info'}>
                    {a.urgency}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
