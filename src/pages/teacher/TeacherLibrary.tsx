import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Search, FileText, Video, Link2, BookOpen, Trash2, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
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

export const TeacherLibrary = () => {
  const [search, setSearch] = useState('');
  const [showUpload, setShowUpload] = useState(false);
  const color = '#1D9E75';

  const filtered = mockLibraryItems.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpload = () => {
    toast.success('Material uploaded to library!');
    setShowUpload(false);
  };

  return (
    <div className="pb-6">
      <PortalHeader color={color} title="Learning Library" />

      <div className="px-4 mt-4 space-y-4">
        <Input leftIcon={<Search size={15} />} placeholder="Search materials..." value={search} onChange={e => setSearch(e.target.value)} />

        <Button color={color} leftIcon={<Upload size={16} />} className="w-full" onClick={() => setShowUpload(true)}>
          Upload New Material
        </Button>

        <div className="space-y-2">
          {filtered.map((item, i) => {
            const Icon = typeIcons[item.material_type];
            const color2 = typeColors[item.material_type];
            const subj = mockSubjects.find(s => s.id === item.subject_id);
            return (
              <motion.div key={item.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <Card padding="sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color2}15` }}>
                      <Icon size={18} style={{ color: color2 }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-brand-text-primary truncate">{item.title}</p>
                      <div className="flex gap-1.5 mt-0.5">
                        <Badge variant="default" className="capitalize text-[10px]">{item.material_type.replace('_', ' ')}</Badge>
                        {subj && <Badge variant="purple" className="text-[10px]">{subj.name}</Badge>}
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button className="p-1.5 hover:bg-gray-100 rounded-lg" aria-label="View"><Eye size={14} className="text-brand-text-secondary" /></button>
                      <button className="p-1.5 hover:bg-red-50 rounded-lg" aria-label="Delete" onClick={() => toast.success('Deleted')}><Trash2 size={14} className="text-brand-danger" /></button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      <Modal isOpen={showUpload} onClose={() => setShowUpload(false)} title="Upload Learning Material">
        <div className="p-5 space-y-4">
          <Input label="Title" placeholder="e.g. Chapter 7 Revision Notes" />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Type</label>
              <select className="w-full rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm">
                {['document', 'study_guide', 'past_paper', 'notes', 'video', 'link', 'research_guide'].map(t => (
                  <option key={t} value={t}>{t.replace('_', ' ')}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Subject</label>
              <select className="w-full rounded-input border border-[rgba(83,74,183,0.2)] px-3 py-2.5 text-sm">
                {mockSubjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-brand-teal transition-colors cursor-pointer">
            <Upload size={24} className="mx-auto text-brand-text-secondary mb-2" />
            <p className="text-sm text-brand-text-secondary">Click to upload file</p>
            <p className="text-xs text-brand-text-secondary mt-1">PDF, Word, video · Max 50MB</p>
          </div>
          <Button color={color} className="w-full" onClick={handleUpload}>Upload Material</Button>
        </div>
      </Modal>
    </div>
  );
};
