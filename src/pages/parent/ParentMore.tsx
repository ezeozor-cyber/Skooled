import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, BookOpen, Calendar, Image, LogOut, ChevronRight } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { AIAssistantButton } from '@/components/shared/AIAssistantButton';
import toast from 'react-hot-toast';

const LINKS = [
  { to: '/parent/trip-tracker', icon: MapPin, label: 'Trip Tracker', desc: '1 active trip — Grade 9B', color: '#534AB7' },
  { to: '/parent/homework', icon: BookOpen, label: 'Homework & Assignments', desc: '3 pending', color: '#185FA5' },
  { to: '/parent/calendar', icon: Calendar, label: 'School Calendar', desc: 'Exams start 16 Jun', color: '#1D9E75' },
  { to: '/parent/gallery', icon: Image, label: 'Photo Gallery', desc: '4 albums', color: '#D85A30' },
];

export const ParentMore = () => {
  const { user, student, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Signed out successfully');
    navigate('/login');
  };

  return (
    <div className="pb-6">
      <PortalHeader color="#534AB7" title="More" />
      <div className="px-4 mt-4 space-y-4">
        {/* Profile card */}
        <Card>
          <div className="flex items-center gap-3">
            <Avatar name={user?.full_name || ''} size="lg" color="#534AB7" />
            <div>
              <p className="font-semibold text-brand-text-primary">{user?.full_name}</p>
              <p className="text-xs text-brand-text-secondary">{user?.email}</p>
              <p className="text-xs text-brand-text-secondary mt-0.5">Parent of {student?.full_name}</p>
            </div>
          </div>
        </Card>

        {/* Quick links */}
        <div className="space-y-2">
          {LINKS.map((link, i) => (
            <motion.div key={link.to} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
              <Card hover onClick={() => navigate(link.to)} padding="sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${link.color}15` }}>
                    <link.icon size={18} style={{ color: link.color }} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-brand-text-primary">{link.label}</p>
                    <p className="text-xs text-brand-text-secondary">{link.desc}</p>
                  </div>
                  <ChevronRight size={16} className="text-brand-text-secondary" />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* AI Assistant */}
        <div className="flex justify-center">
          <AIAssistantButton />
        </div>

        {/* Sign out */}
        <Card hover onClick={handleLogout} className="bg-red-50 border border-red-100" padding="sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
              <LogOut size={18} className="text-brand-danger" />
            </div>
            <p className="text-sm font-semibold text-brand-danger">Sign Out</p>
          </div>
        </Card>
      </div>
    </div>
  );
};
