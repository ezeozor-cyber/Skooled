import { motion } from 'framer-motion';
import { UserPlus, Mail, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockUsers } from '@/lib/mockData';

const color = '#185FA5';

const ROLES = ['management', 'teacher', 'finance'];

export const ManagementStaff = () => {
  const staff = mockUsers.filter(u => ROLES.includes(u.role));

  return (
    <div className="pb-6">
      <PortalHeader color={color} title="Staff Management" />

      <div className="px-4 mt-4 space-y-4 md:px-6">
        <Button color={color} leftIcon={<UserPlus size={16} />} className="w-full" onClick={() => toast.success('Invite email sent!')}>
          Invite New Staff Member
        </Button>

        <div className="space-y-2">
          {staff.map((u, i) => (
            <motion.div key={u.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card padding="sm">
                <div className="flex items-center gap-3">
                  <Avatar name={u.full_name} size="md" color={color} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-brand-text-primary">{u.full_name}</p>
                    <p className="text-xs text-brand-text-secondary truncate">{u.email}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="info" className="capitalize text-[10px]">{u.role}</Badge>
                      <Badge variant={u.is_active ? 'success' : 'danger'} className="text-[10px]">{u.is_active ? 'Active' : 'Inactive'}</Badge>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-1.5 hover:bg-gray-100 rounded-lg" aria-label="Email staff" onClick={() => toast.success(`Email to ${u.full_name}`)}>
                      <Mail size={14} className="text-brand-text-secondary" />
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded-lg" aria-label="Permissions">
                      <Shield size={14} className="text-brand-text-secondary" />
                    </button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Role permissions */}
        <Card>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-3 font-display">Role Permission Matrix</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left pb-2 text-brand-text-secondary font-medium">Permission</th>
                  {['Management', 'Teacher', 'Finance'].map(r => <th key={r} className="text-center pb-2 text-brand-text-secondary font-medium px-2">{r}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  ['View all results', true, true, false],
                  ['Mark results', false, true, false],
                  ['Send broadcasts', true, false, false],
                  ['Manage fees', true, false, true],
                  ['View financial reports', true, false, true],
                  ['Manage staff', true, false, false],
                ].map(([perm, ...vals]) => (
                  <tr key={perm as string} className="border-b border-gray-50">
                    <td className="py-2 text-brand-text-secondary">{perm}</td>
                    {(vals as boolean[]).map((v, i) => (
                      <td key={i} className="text-center py-2">
                        <span className={v ? 'text-brand-teal' : 'text-gray-300'}>{v ? '✓' : '✗'}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};
