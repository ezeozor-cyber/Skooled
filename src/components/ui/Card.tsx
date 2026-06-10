import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';
import type React from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg' | 'none';
  style?: React.CSSProperties;
}

const paddingMap = { sm: 'p-3', md: 'p-4', lg: 'p-6', none: '' };

export const Card = ({ children, className, onClick, hover = false, padding = 'md', style }: CardProps) => (
  <motion.div
    whileHover={hover || onClick ? { y: -2, boxShadow: '0 4px 12px rgba(83,74,183,0.15), 0 12px 32px rgba(83,74,183,0.10)' } : undefined}
    onClick={onClick}
    style={style}
    className={cn(
      'bg-white rounded-card shadow-card border border-[rgba(83,74,183,0.1)]',
      onClick ? 'cursor-pointer' : '',
      paddingMap[padding],
      className
    )}
  >
    {children}
  </motion.div>
);
