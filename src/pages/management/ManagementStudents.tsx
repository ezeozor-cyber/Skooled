import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, AlertTriangle, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { Modal } from '@/components/ui/Modal';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockStudents, mockResults, mockAttendance, mockCases } from '@/lib/mockData';
import { getResultsForStudent, getSubjectAverage, getAttendanceRate } from '@/lib/mockData';
import { getScoreColor } from '@/lib/utils';
import type { Student } from '@/types';

const color = '#185FA5';

export const ManagementStudents = () => {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Student | null>(null);

  const filtered = mockStudents.filter(s =>
    s.full_name.toLowerCase().includes(search.toLowerCase()) ||
    s.learner_number.includes(search)
  );

  return (
    <div className="pb-6">
      <PortalHeader color={color} title="Student Records" />

      <div className="px-4 mt-4 space-y-4 md:px-6">
        <Input leftIcon={<Search size={15} />} placeholder="Search by name or learner number..." value={search} onChange={e => setSearch(e.target.value)} />

        <div className="space-y-2">
          {filtered.map((student, i) => {
            const results = getResultsForStudent(student.id);
            const avg = getSubjectAverage(results);
            const attendance = getAttendanceRate(student.id);
            const hasCase = mockCases.some(c => c.student_id === student.id);
            const isAtRisk = avg < 50 || attendance < 80;
            return (
              <motion.div key={student.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card hover onClick={() => setSelected(student)} padding="sm">
                  <div className="flex items-center gap-3">
                    <Avatar name={student.full_name} size="md" color={color} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-brand-text-primary">{student.full_name}</p>
                        {isAtRisk && <AlertTriangle size={13} className="text-brand-danger" />}
                      </div>
                      <p className="text-xs text-brand-text-secondary">Grade {student.grade}{student.class_name} · {student.learner_number}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className={`text-[10px] font-medium ${getScoreColor(avg)}`}>Avg: {avg}%</span>
                        <span className={`text-[10px] font-medium ${attendance >= 90 ? 'text-brand-teal' : attendance >= 80 ? 'text-brand-amber' : 'text-brand-danger'}`}>
                          Att: {attendance}%
                        </span>
                        {hasCase && <Badge variant="warning" className="text-[10px]">Case open</Badge>}
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-brand-text-secondary" />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.full_name} size="lg">
        <div className="p-5 space-y-4">
          {selected && (
            <>
              <div className="flex items-center gap-3">
                <Avatar name={selected.full_name} size="xl" color={color} />
                <div>
                  <p className="font-semibold text-brand-text-primary">{selected.full_name}</p>
                  <p className="text-sm text-brand-text-secondary">Grade {selected.grade}{selected.class_name}</p>
                  <p className="text-xs text-brand-text-secondary">{selected.learner_number}</p>
                  {selected.dob && <p className="text-xs text-brand-text-secondary">DOB: {selected.dob}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#F8F7FF] rounded-xl p-3">
                  <p className="text-xs text-brand-text-secondary">Term Average</p>
                  <p className="text-xl font-bold font-display" style={{ color }}>{getSubjectAverage(getResultsForStudent(selected.id))}%</p>
                </div>
                <div className="bg-[#F8F7FF] rounded-xl p-3">
                  <p className="text-xs text-brand-text-secondary">Attendance</p>
                  <p className="text-xl font-bold font-display text-brand-teal">{getAttendanceRate(selected.id)}%</p>
                </div>
              </div>

              {Object.keys(selected.medical_info).length > 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                  <p className="text-xs font-semibold text-amber-800 mb-1">Medical Information</p>
                  {Object.entries(selected.medical_info).map(([k, v]) => (
                    <p key={k} className="text-xs text-amber-700"><strong className="capitalize">{k}:</strong> {v}</p>
                  ))}
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-brand-text-primary mb-1">Emergency Contacts</p>
                {selected.emergency_contacts.map((c, i) => (
                  <div key={i} className="flex justify-between p-2 bg-gray-50 rounded-xl mb-1">
                    <div>
                      <p className="text-xs font-medium text-brand-text-primary">{c.name}</p>
                      <p className="text-[10px] text-brand-text-secondary">{c.relationship}</p>
                    </div>
                    <a href={`tel:${c.phone}`} className="text-xs text-brand-purple">{c.phone}</a>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </Modal>
    </div>
  );
};
