import { cn } from '@/lib/utils';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label, error, leftIcon, rightIcon, hint, className, id, ...props
}, ref) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-brand-text-primary mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text-secondary">{leftIcon}</span>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full rounded-input border bg-white text-brand-text-primary placeholder:text-brand-text-secondary',
            'px-3 py-2.5 text-sm transition-all duration-150',
            'focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple',
            error ? 'border-brand-danger bg-red-50' : 'border-[rgba(83,74,183,0.2)] hover:border-brand-purple/50',
            leftIcon ? 'pl-9' : '',
            rightIcon ? 'pr-9' : '',
            className
          )}
          {...props}
        />
        {rightIcon && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-text-secondary">{rightIcon}</span>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-brand-danger">{error}</p>}
      {hint && !error && <p className="mt-1 text-xs text-brand-text-secondary">{hint}</p>}
    </div>
  );
});

Input.displayName = 'Input';
