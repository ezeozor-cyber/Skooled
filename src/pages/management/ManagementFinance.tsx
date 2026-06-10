import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Download, AlertTriangle, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockPayments, mockStudents } from '@/lib/mockData';
import { formatCurrency, formatDate } from '@/lib/utils';

const COLLECTION_TREND = [
  { week: 'W1', collected: 45000 }, { week: 'W2', collected: 62000 },
  { week: 'W3', collected: 38000 }, { week: 'W4', collected: 71000 },
];

const PIE_DATA = [
  { name: 'School Fees', value: 68, color: '#185FA5' },
  { name: 'Tuck Shop', value: 12, color: '#1D9E75' },
  { name: 'Trips', value: 11, color: '#534AB7' },
  { name: 'Other', value: 9, color: '#EF9F27' },
];

const color = '#185FA5';

export const ManagementFinance = () => {
  const total = 2450000;
  const collected = 1894000;
  const outstanding = total - collected;
  const pct = Math.round((collected / total) * 100);

  return (
    <div className="pb-6">
      <PortalHeader color={color} title="Finance Dashboard" />

      <div className="px-4 mt-4 space-y-4 md:px-6">
        {/* Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Total Billed', value: formatCurrency(total), color: '#6B6B8A' },
            { label: 'Collected', value: formatCurrency(collected), color: '#1D9E75' },
            { label: 'Outstanding', value: formatCurrency(outstanding), color: '#E24B4A' },
            { label: '% Collected', value: `${pct}%`, color: color },
          ].map((s, i) => (
            <Card key={i} padding="sm">
              <p className="text-xl font-bold font-display" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-brand-text-secondary">{s.label}</p>
            </Card>
          ))}
        </div>

        {/* Collection progress */}
        <Card>
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-semibold text-brand-text-primary font-display">Term 2 Collection Progress</p>
            <span className="text-sm font-bold" style={{ color }}>{pct}%</span>
          </div>
          <ProgressBar value={pct} useScoreColor height="md" animated />
          <p className="text-xs text-brand-text-secondary mt-1.5">{formatCurrency(collected)} collected of {formatCurrency(total)}</p>
        </Card>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <p className="text-sm font-semibold text-brand-text-primary mb-3 font-display">Weekly Collection</p>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={COLLECTION_TREND} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `R${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={v => [formatCurrency(v as number), 'Collected']} contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="collected" fill={color} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <p className="text-sm font-semibold text-brand-text-primary mb-3 font-display">Payment Categories</p>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value">
                  {PIE_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v, n) => [`${v}%`, n]} contentStyle={{ borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 justify-center">
              {PIE_DATA.map(d => (
                <div key={d.name} className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-[10px] text-brand-text-secondary">{d.name}: {d.value}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Outstanding accounts */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-brand-text-primary font-display">Outstanding Accounts</h3>
            <Button variant="ghost" size="sm" leftIcon={<Download size={13} />} className="text-brand-teal"
              onClick={() => toast.success('Exporting...')}>Export</Button>
          </div>
          <div className="space-y-2">
            {mockPayments.filter(p => p.status !== 'paid').map((p, i) => {
              const student = mockStudents.find(s => s.id === p.student_id);
              return (
                <motion.div key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}>
                  <Card padding="sm">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-brand-text-primary">{student?.full_name}</p>
                        <p className="text-xs text-brand-text-secondary">Grade {student?.grade}{student?.class_name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={p.status === 'overdue' ? 'danger' : 'warning'} dot className="capitalize">
                            {p.status.replace('_', ' ')}
                          </Badge>
                          {p.due_date && <span className="text-[10px] text-brand-text-secondary">Due: {formatDate(p.due_date)}</span>}
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-base font-bold font-display text-brand-text-primary">{formatCurrency(p.amount_zar)}</p>
                        <Button variant="ghost" size="sm" leftIcon={<Send size={11} />} className="text-brand-purple mt-1 text-[10px]"
                          onClick={() => toast.success(`Reminder sent`)}>
                          Remind
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
