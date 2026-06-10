import { cn, getInitials } from '@/lib/utils';

interface AvatarProps {
  name: string;
  imageUrl?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: string;
  className?: string;
}

const sizeMap = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-xl',
};

const colorMap = [
  'bg-purple-100 text-purple-700',
  'bg-teal-100 text-teal-700',
  'bg-orange-100 text-orange-700',
  'bg-blue-100 text-blue-700',
  'bg-pink-100 text-pink-700',
];

const getColor = (name: string) => {
  const idx = name.charCodeAt(0) % colorMap.length;
  return colorMap[idx];
};

export const Avatar = ({ name, imageUrl, size = 'md', color, className }: AvatarProps) => {
  const initials = getInitials(name);
  const colorClass = color ? '' : getColor(name);

  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center font-semibold select-none overflow-hidden flex-shrink-0',
        sizeMap[size],
        !imageUrl ? colorClass : '',
        className
      )}
      style={color && !imageUrl ? { backgroundColor: `${color}20`, color } : undefined}
      aria-label={name}
    >
      {imageUrl ? (
        <img src={imageUrl} alt={name} className="w-full h-full object-cover" loading="lazy" />
      ) : (
        initials
      )}
    </div>
  );
};
