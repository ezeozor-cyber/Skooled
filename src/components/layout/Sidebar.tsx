import { motion } from 'framer-motion';
import { NavLink, useNavigate } from 'react-router-dom';
import { LogOut, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { SchoolBrand } from '@/components/shared/SchoolBrand';
import { Avatar } from '@/components/ui/Avatar';
import { NotificationBell } from '@/components/shared/NotificationBell';
import type { LucideIcon } from 'lucide-react';

interface NavItem {
  to: string;
  icon: LucideIcon;
  label: string;
}

interface SidebarProps {
  items: NavItem[];
  color?: string;
}

export const Sidebar = ({ items, color = '#534AB7' }: SidebarProps) => {
  const { user, school, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <aside className="hidden md:flex flex-col w-60 bg-white border-r border-gray-100 fixed left-0 top-0 bottom-0 z-30 shadow-sm">
      {/* Logo */}
      <div className="p-5 border-b border-gray-100">
        <SchoolBrand school={school!} size="md" />
      </div>

      {/* Nav links */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto" aria-label="Sidebar navigation">
        {items.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end>
            {({ isActive }) => (
              <motion.div
                whileHover={{ x: 2 }}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                  isActive
                    ? 'text-white shadow-sm'
                    : 'text-brand-text-secondary hover:bg-gray-50 hover:text-brand-text-primary'
                )}
                style={isActive ? { backgroundColor: color } : {}}
              >
                <Icon size={18} strokeWidth={isActive ? 2.5 : 1.8} />
                <span className="flex-1">{label}</span>
                {isActive && <ChevronRight size={14} />}
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User footer */}
      <div className="p-3 border-t border-gray-100">
        <div className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-gray-50 transition-colors">
          <Avatar name={user?.full_name || 'User'} size="sm" color={color} />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-brand-text-primary truncate">{user?.full_name}</p>
            <p className="text-[10px] text-brand-text-secondary capitalize">{user?.role}</p>
          </div>
          <div className="flex items-center gap-1">
            <NotificationBell />
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 mt-1 rounded-xl text-sm text-brand-text-secondary hover:bg-red-50 hover:text-brand-danger transition-colors"
        >
          <LogOut size={16} />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
};
