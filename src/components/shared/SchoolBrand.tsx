import { cn } from '@/lib/utils';
import type { School } from '@/types';

interface SchoolBrandProps {
  school: School;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showName?: boolean;
  light?: boolean;
}

export const SchoolBrand = ({ school, size = 'md', className, showName = true, light = false }: SchoolBrandProps) => {
  const sizeMap = { sm: 'w-7 h-7 text-xs', md: 'w-9 h-9 text-sm', lg: 'w-12 h-12 text-lg' };
  const textMap = { sm: 'text-sm', md: 'text-base', lg: 'text-xl' };
  const initial = school.name.charAt(0).toUpperCase();

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div
        className={cn('rounded-xl flex items-center justify-center font-bold text-white flex-shrink-0', sizeMap[size])}
        style={{ backgroundColor: school.primary_color }}
      >
        {school.logo_url ? (
          <img src={school.logo_url} alt={school.name} className="w-full h-full object-contain rounded-xl" />
        ) : initial}
      </div>
      {showName && (
        <span className={cn('font-semibold font-display truncate', textMap[size], light ? 'text-white' : 'text-brand-text-primary')}>
          {school.name}
        </span>
      )}
    </div>
  );
};
