import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  color?: string;
}

const variantStyles = {
  primary: 'bg-brand-purple text-white hover:bg-[#453da3] shadow-sm',
  secondary: 'bg-brand-teal text-white hover:bg-[#178a64] shadow-sm',
  outline: 'border-2 border-brand-purple text-brand-purple hover:bg-[#F8F7FF]',
  ghost: 'text-brand-text-secondary hover:bg-gray-100',
  danger: 'bg-brand-danger text-white hover:bg-[#c93d3c] shadow-sm',
};

const sizeStyles = {
  sm: 'px-3 py-1.5 text-sm gap-1.5',
  md: 'px-4 py-2.5 text-sm gap-2',
  lg: 'px-6 py-3 text-base gap-2',
};

export const Button = ({
  variant = 'primary',
  size = 'md',
  isLoading,
  leftIcon,
  rightIcon,
  children,
  className,
  disabled,
  color,
  style,
  ...props
}: ButtonProps) => (
  <motion.button
    whileTap={{ scale: 0.97 }}
    whileHover={{ scale: 1.01 }}
    className={cn(
      'inline-flex items-center justify-center font-medium rounded-btn transition-all duration-150 select-none disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-purple',
      variantStyles[variant],
      sizeStyles[size],
      className
    )}
    disabled={disabled || isLoading}
    style={color ? { backgroundColor: color, ...style } : style}
    aria-busy={isLoading}
    {...(props as object)}
  >
    {isLoading ? <Loader2 className="animate-spin" size={16} /> : leftIcon}
    {children}
    {!isLoading && rightIcon}
  </motion.button>
);
