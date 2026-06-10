import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface NavItem {
  to: string;
  icon: LucideIcon;
  label: string;
}

interface BottomNavProps {
  items: NavItem[];
  color?: string;
}

export const BottomNav = ({ items, color = '#534AB7' }: BottomNavProps) => (
  <nav
    className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-white border-t border-gray-100 safe-area-pb"
    style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    aria-label="Main navigation"
  >
    <div className="flex items-stretch">
      {items.map(({ to, icon: Icon, label }) => (
        <NavLink key={to} to={to} end className="flex-1">
          {({ isActive }) => (
            <div className="flex flex-col items-center justify-center py-2 gap-0.5 relative">
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-indicator"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full"
                  style={{ backgroundColor: color }}
                />
              )}
              <motion.div
                animate={isActive ? { scale: 1.15 } : { scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              >
                <Icon size={22} style={isActive ? { color } : { color: '#6B6B8A' }} strokeWidth={isActive ? 2.5 : 1.8} />
              </motion.div>
              <span className={cn('text-[10px] font-medium', isActive ? 'font-semibold' : 'text-brand-text-secondary')}
                style={isActive ? { color } : {}}>
                {label}
              </span>
            </div>
          )}
        </NavLink>
      ))}
    </div>
  </nav>
);
