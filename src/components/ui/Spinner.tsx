import { cn } from '@/lib/utils';

interface SpinnerProps { size?: 'sm' | 'md' | 'lg'; color?: string; className?: string; }

const sizeMap = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' };

export const Spinner = ({ size = 'md', color = '#534AB7', className }: SpinnerProps) => (
  <div className={cn('animate-spin rounded-full border-2 border-transparent', sizeMap[size], className)}
    style={{ borderTopColor: color, borderRightColor: `${color}40` }} role="status" aria-label="Loading" />
);

export const SkeletonLine = ({ className }: { className?: string }) => (
  <div className={cn('bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer bg-[length:200%_100%] rounded-lg', className)} />
);

export const SkeletonCard = () => (
  <div className="bg-white rounded-card shadow-card p-4 space-y-3">
    <SkeletonLine className="h-4 w-3/4" />
    <SkeletonLine className="h-3 w-1/2" />
    <SkeletonLine className="h-3 w-2/3" />
  </div>
);
