import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-brand-bg-secondary">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="w-20 h-20 bg-brand-purple rounded-3xl flex items-center justify-center mx-auto mb-6">
          <GraduationCap size={40} className="text-white" />
        </div>
        <h1 className="text-6xl font-bold font-display text-brand-purple mb-2">404</h1>
        <h2 className="text-xl font-semibold text-brand-text-primary mb-2 font-display">Page not found</h2>
        <p className="text-brand-text-secondary mb-8 max-w-xs">
          Looks like this page went on a field trip. Let's get you back to school.
        </p>
        <Button onClick={() => navigate('/')} leftIcon={<Home size={16} />}>Back to Home</Button>
      </motion.div>
    </div>
  );
};
