import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export const EmptyState = ({ icon, title, description, action }: EmptyStateProps) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center py-12 px-6 text-center"
  >
    {icon && (
      <div className="w-16 h-16 bg-[#F8F7FF] rounded-2xl flex items-center justify-center mb-4 text-brand-purple">
        {icon}
      </div>
    )}
    <h3 className="text-base font-semibold text-brand-text-primary font-display mb-1">{title}</h3>
    {description && <p className="text-sm text-brand-text-secondary mb-4 max-w-xs">{description}</p>}
    {action}
  </motion.div>
);
