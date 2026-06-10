import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PortalHeaderProps {
  color?: string;
  title: string;
  subtitle?: string;
  rightContent?: ReactNode;
  className?: string;
}

export const PortalHeader = ({ color = '#534AB7', title, subtitle, rightContent, className }: PortalHeaderProps) => (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    className={`px-4 pt-4 pb-5 text-white ${className || ''}`}
    style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)` }}
  >
    <div className="flex items-start justify-between">
      <div>
        <h1 className="text-xl font-bold font-display leading-tight">{title}</h1>
        {subtitle && <p className="text-sm text-white/80 mt-0.5">{subtitle}</p>}
      </div>
      {rightContent}
    </div>
  </motion.div>
);
