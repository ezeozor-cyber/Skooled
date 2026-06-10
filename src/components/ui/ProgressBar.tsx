import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { getScoreBarColor } from '@/lib/utils';

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
  useScoreColor?: boolean;
  height?: 'xs' | 'sm' | 'md';
  showLabel?: boolean;
  animated?: boolean;
  className?: string;
}

const heightMap = { xs: 'h-1', sm: 'h-2', md: 'h-3' };

export const ProgressBar = ({
  value, max = 100, color, useScoreColor = false, height = 'sm',
  showLabel = false, animated = true, className
}: ProgressBarProps) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const barColor = color || (useScoreColor ? getScoreBarColor(pct) : '#534AB7');

  return (
    <div className={cn('w-full', className)}>
      <div className={cn('w-full bg-gray-100 rounded-full overflow-hidden', heightMap[height])}>
        <motion.div
          initial={animated ? { width: 0 } : { width: `${pct}%` }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          className="h-full rounded-full"
          style={{ backgroundColor: barColor }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-brand-text-secondary mt-0.5">{pct.toFixed(0)}%</span>
      )}
    </div>
  );
};
