import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple';
  size?: 'sm' | 'md';
  className?: string;
  dot?: boolean;
}

const variantStyles = {
  default: 'bg-gray-100 text-gray-700',
  success: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border border-amber-200',
  danger: 'bg-red-50 text-brand-danger border border-red-200',
  info: 'bg-blue-50 text-blue-700 border border-blue-200',
  purple: 'bg-[#F8F7FF] text-brand-purple border border-[rgba(83,74,183,0.2)]',
};

const dotColors = {
  default: 'bg-gray-400',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-brand-danger',
  info: 'bg-blue-500',
  purple: 'bg-brand-purple',
};

const sizeStyles = { sm: 'text-xs px-2 py-0.5', md: 'text-xs px-2.5 py-1' };

export const Badge = ({ children, variant = 'default', size = 'sm', className, dot }: BadgeProps) => (
  <span className={cn('inline-flex items-center gap-1.5 font-medium rounded-full', variantStyles[variant], sizeStyles[size], className)}>
    {dot && <span className={cn('w-1.5 h-1.5 rounded-full', dotColors[variant])} />}
    {children}
  </span>
);
