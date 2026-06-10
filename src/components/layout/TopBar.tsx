import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { NotificationBell } from '@/components/shared/NotificationBell';
import { SchoolBrand } from '@/components/shared/SchoolBrand';
import { useAuthStore } from '@/store/authStore';

interface TopBarProps {
  title?: string;
  showBack?: boolean;
  color?: string;
  rightContent?: React.ReactNode;
}

export const TopBar = ({ title, showBack, color, rightContent }: TopBarProps) => {
  const navigate = useNavigate();
  const { school } = useAuthStore();
  const barColor = color || school?.primary_color || '#534AB7';

  return (
    <motion.header
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-30 md:hidden"
      style={{ backgroundColor: barColor }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white" style={{ paddingTop: 'max(12px, env(safe-area-inset-top))' }}>
        {showBack ? (
          <button onClick={() => navigate(-1)} className="p-1.5 rounded-lg hover:bg-white/20 transition-colors" aria-label="Go back">
            <ArrowLeft size={20} />
          </button>
        ) : (
          <SchoolBrand school={school!} size="sm" light />
        )}
        <h1 className="font-semibold text-sm font-display absolute left-1/2 -translate-x-1/2">{title}</h1>
        <div className="flex items-center gap-1">
          {rightContent}
          <NotificationBell />
        </div>
      </div>
    </motion.header>
  );
};
