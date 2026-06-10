import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, FileText, Video, Link2, BookOpen, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockLibraryItems, mockSubjects } from '@/lib/mockData';
import type { MaterialType } from '@/types';

const typeIcons: Record<MaterialType, typeof FileText> = {
  document: FileText, link: Link2, video: Video, past_paper: FileText,
  study_guide: BookOpen, notes: FileText, research_guide: BookOpen,
};

const typeColors: Record<MaterialType, string> = {
  document: '#534AB7', link: '#185FA5', video: '#D85A30',
  past_paper: '#E24B4A', study_guide: '#1D9E75', notes: '#EF9F27', research_guide: '#534AB7',
};

export const StudentLibrary = () => {
  const [search, setSearch] = useState('');
  const [read, setRead] = useState<Set<string>>(new Set());
  const [filterSubj, setFilterSubj] = useState('');
  const color = '#D85A30';

  const filtered = mockLibraryItems.filter(item => {
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchSubj = !filterSubj || item.subject_id === filterSubj;
    return matchSearch && matchSubj;
  });

  const grouped = filtered.reduce<Record<string, typeof filtered>>((acc, item) => {
    const subj = mockSubjects.find(s => s.id === item.subject_id)?.name || 'Other';
    if (!acc[subj]) acc[subj] = [];
    acc[subj].push(item);
    return acc;
  }, {});

  return (
    <div className="pb-6">
      <PortalHeader color={color} title="Learning Library" />

      <div className="px-4 mt-4 space-y-4">
        <Input leftIcon={<Search size={15} />} placeholder="Search materials..." value={search} onChange={e => setSearch(e.target.value)} />

        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          <button onClick={() => setFilterSubj('')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium flex-shrink-0 transition-all ${!filterSubj ? 'text-white' : 'bg-white text-brand-text-secondary border border-gray-100'}`}
            style={!filterSubj ? { backgroundColor: color } : {}}>
            All
          </button>
          {mockSubjects.map(s => (
            <button key={s.id} onClick={() => setFilterSubj(s.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium flex-shrink-0 transition-all ${filterSubj === s.id ? 'text-white' : 'bg-white text-brand-text-secondary border border-gray-100'}`}
              style={filterSubj === s.id ? { backgroundColor: color } : {}}>
              {s.name.split(' ')[0]}
            </button>
          ))}
        </div>

        {Object.entries(grouped).map(([subject, items]) => (
          <div key={subject}>
            <h3 className="text-sm font-semibold text-brand-text-primary mb-2 font-display">{subject}</h3>
            <div className="space-y-2">
              {items.map((item, i) => {
                const Icon = typeIcons[item.material_type];
                const itemColor = typeColors[item.material_type];
                const isRead = read.has(item.id);
                return (
                  <motion.div key={item.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                    <Card padding="sm" className={isRead ? 'opacity-60' : ''}>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${itemColor}15` }}>
                          <Icon size={18} style={{ color: itemColor }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-brand-text-primary truncate">{item.title}</p>
                          <Badge variant="default" className="capitalize text-[10px] mt-0.5">{item.material_type.replace('_', ' ')}</Badge>
                        </div>
                        <button
                          onClick={() => setRead(r => { const n = new Set(r); n.has(item.id) ? n.delete(item.id) : n.add(item.id); return n; })}
                          className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${isRead ? 'bg-emerald-100' : 'bg-gray-100'}`}
                          aria-label={isRead ? 'Mark as unread' : 'Mark as read'}
                        >
                          <CheckCircle size={14} className={isRead ? 'text-brand-teal' : 'text-gray-400'} />
                        </button>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
