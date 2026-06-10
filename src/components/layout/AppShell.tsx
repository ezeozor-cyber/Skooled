import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { TopBar } from './TopBar';
import { SkeletonCard } from '@/components/ui/Spinner';
import { useAuthStore } from '@/store/authStore';
import {
  Home, BookOpen, MessageCircle, CreditCard, MoreHorizontal,
  BarChart2, ClipboardList, Users, Megaphone, Settings,
  CheckSquare, Library, BriefcaseMedical
} from 'lucide-react';

const portalNav = {
  parent: {
    color: '#534AB7',
    items: [
      { to: '/parent', icon: Home, label: 'Home' },
      { to: '/parent/results', icon: BarChart2, label: 'Results' },
      { to: '/parent/messages', icon: MessageCircle, label: 'Messages' },
      { to: '/parent/payments', icon: CreditCard, label: 'Pay' },
      { to: '/parent/more', icon: MoreHorizontal, label: 'More' },
    ],
  },
  teacher: {
    color: '#1D9E75',
    items: [
      { to: '/teacher', icon: Home, label: 'Home' },
      { to: '/teacher/markbook', icon: BarChart2, label: 'Marks' },
      { to: '/teacher/assignments', icon: CheckSquare, label: 'Tasks' },
      { to: '/teacher/messages', icon: MessageCircle, label: 'Msgs' },
      { to: '/teacher/register', icon: ClipboardList, label: 'Class' },
    ],
  },
  student: {
    color: '#D85A30',
    items: [
      { to: '/student', icon: Home, label: 'Home' },
      { to: '/student/assignments', icon: CheckSquare, label: 'Tasks' },
      { to: '/student/results', icon: BarChart2, label: 'Results' },
      { to: '/student/library', icon: Library, label: 'Library' },
      { to: '/student/messages', icon: MessageCircle, label: 'Msgs' },
    ],
  },
  management: {
    color: '#185FA5',
    items: [
      { to: '/management', icon: Home, label: 'Overview' },
      { to: '/management/finance', icon: CreditCard, label: 'Finance' },
      { to: '/management/students', icon: Users, label: 'Students' },
      { to: '/management/broadcast', icon: Megaphone, label: 'Broadcast' },
      { to: '/management/settings', icon: Settings, label: 'Settings' },
    ],
  },
};

const roleToPortal = (role: string): keyof typeof portalNav => {
  if (role === 'parent') return 'parent';
  if (role === 'teacher') return 'teacher';
  if (role === 'student') return 'student';
  return 'management';
};

export const AppShell = () => {
  const { user } = useAuthStore();
  const portal = roleToPortal(user?.role || 'parent');
  const { color, items } = portalNav[portal];

  return (
    <div className="min-h-screen bg-brand-bg-secondary">
      {/* Desktop sidebar */}
      <Sidebar items={items} color={color} />

      {/* Mobile top bar */}
      <TopBar color={color} />

      {/* Main content */}
      <main className="md:ml-60 pb-20 md:pb-0 pt-14 md:pt-0 min-h-screen">
        <Suspense fallback={<LoadingFallback />}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <Outlet />
          </motion.div>
        </Suspense>
      </main>

      {/* Mobile bottom nav */}
      <BottomNav items={items} color={color} />

      {/* Offline banner */}
      <OfflineBanner />
    </div>
  );
};

const LoadingFallback = () => (
  <div className="p-4 space-y-3">
    <SkeletonCard />
    <SkeletonCard />
    <SkeletonCard />
  </div>
);

const OfflineBanner = () => {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (online) return null;
  return (
    <motion.div
      initial={{ y: -40 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-brand-amber text-white text-xs font-medium py-2 text-center"
    >
      You're offline — showing cached data
    </motion.div>
  );
};

import { useState, useEffect } from 'react';
