import { motion } from 'framer-motion';
import { Image, Camera } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { PortalHeader } from '@/components/layout/PortalHeader';

const GALLERY_ITEMS = [
  { id: 1, title: 'Sports Day 2025', date: '15 Mar 2025', photos: 24, emoji: '🏃', color: '#1D9E75' },
  { id: 2, title: 'Science Fair', date: '28 Feb 2025', photos: 18, emoji: '🔬', color: '#534AB7' },
  { id: 3, title: 'Cultural Day', date: '21 Feb 2025', photos: 42, emoji: '🎭', color: '#D85A30' },
  { id: 4, title: 'Prize Giving Ceremony', date: '10 Jan 2025', photos: 35, emoji: '🏆', color: '#185FA5' },
];

export const ParentGallery = () => (
  <div className="pb-6">
    <PortalHeader color="#534AB7" title="School Gallery" />
    <div className="px-4 mt-4">
      <div className="grid grid-cols-2 gap-3">
        {GALLERY_ITEMS.map((g, i) => (
          <motion.div key={g.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <Card hover padding="none" className="overflow-hidden">
              <div className="h-28 flex items-center justify-center text-5xl" style={{ background: `linear-gradient(135deg, ${g.color}20, ${g.color}10)` }}>
                {g.emoji}
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-brand-text-primary">{g.title}</p>
                <p className="text-xs text-brand-text-secondary">{g.date}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Camera size={11} className="text-brand-text-secondary" />
                  <span className="text-[10px] text-brand-text-secondary">{g.photos} photos</span>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);
