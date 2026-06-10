import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, Eye, EyeOff, GraduationCap, Users, BookOpen, LayoutDashboard } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';

const schema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(4, 'Password required'),
  rememberMe: z.boolean().optional(),
});
type FormData = z.infer<typeof schema>;

const DEMO_USERS = [
  { role: 'parent' as const, label: 'Login as Parent', name: 'Nomsa Molefe', icon: Users, color: '#534AB7', email: 'nomsa.molefe@gmail.com', password: 'demo' },
  { role: 'teacher' as const, label: 'Login as Teacher', name: 'Mrs Dlamini', icon: GraduationCap, color: '#1D9E75', email: 'sdlamini@stmarys.school.za', password: 'demo' },
  { role: 'student' as const, label: 'Login as Student', name: 'Thabo Molefe', icon: BookOpen, color: '#D85A30', email: 'thabo.molefe@students.stmarys.school.za', password: 'demo' },
  { role: 'management' as const, label: 'Login as Principal', name: 'Mrs Mahlangu', icon: LayoutDashboard, color: '#185FA5', email: 'principal@stmarys.school.za', password: 'demo' },
];

const POPIA_PRIVACY = `St Mary's College ("we", "the school") collects and processes your personal information to provide educational services, communicate with parents and learners, manage school fees, and comply with legal obligations. Your data is stored securely using industry-standard encryption. We use Skooled (Pty) Ltd as a data processor. Personal information is not sold to third parties. You have the right to access, correct, or request deletion of your personal data. For data-related requests, contact admin@stmarys.school.za. This policy is governed by the Protection of Personal Information Act 4 of 2013 (POPIA).`;

const POPIA_TERMS = `By using this application, you agree to: (1) Provide accurate personal information. (2) Keep your login credentials confidential. (3) Use the platform only for lawful school-related purposes. (4) Not share, copy, or redistribute content posted by teachers or the school without permission. (5) Accept that the school may contact you via push notification, email, or SMS for school-related communications. (6) Acknowledge that the GPS trip tracker feature uses real-time location data for learner safety purposes only. These terms are subject to South African law and jurisdiction.`;

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, loginAsDemo, consentGiven, giveConsent } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showConsent, setShowConsent] = useState(false);
  const [pendingRole, setPendingRole] = useState<typeof DEMO_USERS[0]['role'] | null>(null);
  const [consentChecked, setConsentChecked] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('parent');

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    const success = await login(data.email, data.password);
    setIsLoading(false);
    if (success) {
      toast.success('Welcome back!');
      navigate(getPortalRoute(pendingRole || 'parent'));
    } else {
      toast.error('Invalid credentials. Try a demo login button.');
    }
  };

  const handleDemoLogin = (demo: typeof DEMO_USERS[0]) => {
    if (!consentGiven) {
      setPendingRole(demo.role);
      setShowConsent(true);
      return;
    }
    loginAsDemo(demo.role);
    toast.success(`Welcome, ${demo.name}!`);
    navigate(getPortalRoute(demo.role));
  };

  const handleConsentAccept = () => {
    if (!consentChecked) { toast.error('Please tick the consent checkbox to continue.'); return; }
    giveConsent();
    setShowConsent(false);
    if (pendingRole) {
      loginAsDemo(pendingRole);
      toast.success('Welcome!');
      navigate(getPortalRoute(pendingRole));
    }
  };

  const getPortalRoute = (role: string) => {
    const routes: Record<string, string> = {
      parent: '/parent', teacher: '/teacher', student: '/student',
      management: '/management', school_admin: '/management',
    };
    return routes[role] || '/parent';
  };

  const currentDemo = DEMO_USERS.find(d => d.role === activeTab) || DEMO_USERS[0];

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex-1 flex flex-col justify-center px-6 py-8 bg-brand-bg-secondary max-w-lg mx-auto md:max-w-none md:mx-0"
      >
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 text-center md:text-left"
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-brand-purple rounded-2xl flex items-center justify-center">
              <GraduationCap size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold font-display text-brand-purple tracking-tight">Skooled</h1>
              <p className="text-xs text-brand-text-secondary -mt-0.5">Get Skooled.</p>
            </div>
          </div>
          <p className="text-brand-text-secondary text-sm max-w-xs mx-auto md:mx-0">
            South Africa's school super-app. Sign in to continue.
          </p>
        </motion.div>

        {/* Role tabs */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="flex bg-white rounded-xl p-1 mb-5 shadow-sm border border-[rgba(83,74,183,0.1)]">
          {DEMO_USERS.map(d => (
            <button
              key={d.role}
              onClick={() => { setActiveTab(d.role); setValue('email', d.email); setValue('password', d.password); }}
              className={`flex-1 py-2 px-1 rounded-lg text-xs font-medium transition-all duration-200 ${activeTab === d.role ? 'text-white shadow-sm' : 'text-brand-text-secondary hover:text-brand-text-primary'}`}
              style={activeTab === d.role ? { backgroundColor: d.color } : {}}
            >
              {d.role.charAt(0).toUpperCase() + d.role.slice(1)}
            </button>
          ))}
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <Input
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="you@school.co.za"
            leftIcon={<Mail size={16} />}
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Your password"
            leftIcon={<Lock size={16} />}
            rightIcon={
              <button type="button" onClick={() => setShowPassword(p => !p)} aria-label="Toggle password visibility">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
            error={errors.password?.message}
            {...register('password')}
          />

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-300 text-brand-purple focus:ring-brand-purple" {...register('rememberMe')} />
              <span className="text-sm text-brand-text-secondary">Remember me</span>
            </label>
            <Link to="/forgot-password" className="text-sm text-brand-purple hover:underline">Forgot password?</Link>
          </div>

          <Button type="submit" variant="primary" size="lg" isLoading={isLoading} className="w-full">
            Sign in
          </Button>
        </motion.form>

        {/* Divider */}
        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
          <div className="relative text-center"><span className="bg-brand-bg-secondary px-3 text-xs text-brand-text-secondary">or demo login</span></div>
        </div>

        {/* Demo buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 gap-2"
        >
          {DEMO_USERS.map((demo, i) => (
            <motion.button
              key={demo.role}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleDemoLogin(demo)}
              className="flex items-center gap-2 p-3 rounded-xl border-2 text-sm font-medium transition-all duration-150 hover:shadow-sm"
              style={{ borderColor: `${demo.color}30`, backgroundColor: `${demo.color}08`, color: demo.color }}
            >
              <demo.icon size={16} />
              <div className="text-left">
                <div className="text-xs font-semibold leading-tight">{demo.label}</div>
                <div className="text-[10px] opacity-70 leading-tight">{demo.name}</div>
              </div>
            </motion.button>
          ))}
        </motion.div>

        <p className="text-center text-xs text-brand-text-secondary mt-6">
          New school?{' '}
          <Link to="/setup" className="text-brand-purple font-medium hover:underline">Set up your school</Link>
        </p>
      </motion.div>

      {/* Right panel — desktop only */}
      <div className="hidden md:flex flex-1 items-center justify-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #534AB7 0%, #1D9E75 100%)' }}>
        <div className="absolute inset-0 opacity-10">
          {[...Array(8)].map((_, i) => (
            <motion.div key={i}
              animate={{ rotate: 360 }}
              transition={{ duration: 20 + i * 3, repeat: Infinity, ease: 'linear' }}
              className="absolute rounded-full border border-white"
              style={{ width: 100 + i * 80, height: 100 + i * 80, top: '50%', left: '50%', marginLeft: -(50 + i * 40), marginTop: -(50 + i * 40) }}
            />
          ))}
        </div>
        <div className="relative z-10 text-center text-white px-8">
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
            <div className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <GraduationCap size={48} className="text-white" />
            </div>
          </motion.div>
          <h2 className="text-4xl font-bold font-display mb-3">Get Skooled.</h2>
          <p className="text-white/80 text-lg leading-relaxed max-w-sm">
            South Africa's first school super-app.<br />
            GPS tracking · AI assistant · Payments · Results
          </p>
          <div className="mt-8 flex items-center justify-center gap-6 text-white/60 text-sm">
            <span>🏫 500+ schools</span>
            <span>👨‍👩‍👧 50k+ families</span>
            <span>🇿🇦 Built in SA</span>
          </div>
        </div>
      </div>

      {/* POPIA Consent Modal */}
      <Modal isOpen={showConsent} onClose={() => setShowConsent(false)} title="Privacy & Consent" size="lg">
        <div className="p-5 space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800">
            <strong>POPIA Notice:</strong> Before using Skooled, please read and accept our privacy policy and terms of service.
          </div>

          <div>
            <h3 className="font-semibold text-sm text-brand-text-primary mb-2">Privacy Policy</h3>
            <div className="bg-gray-50 rounded-xl p-3 text-xs text-brand-text-secondary leading-relaxed max-h-32 overflow-y-auto">
              {POPIA_PRIVACY}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-brand-text-primary mb-2">Terms of Service</h3>
            <div className="bg-gray-50 rounded-xl p-3 text-xs text-brand-text-secondary leading-relaxed max-h-32 overflow-y-auto">
              {POPIA_TERMS}
            </div>
          </div>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={consentChecked}
              onChange={e => setConsentChecked(e.target.checked)}
              className="mt-0.5 rounded border-gray-300 text-brand-purple focus:ring-brand-purple"
            />
            <span className="text-xs text-brand-text-secondary leading-relaxed">
              I consent to Skooled processing my personal information in accordance with POPIA and the school's data processing agreement. I have read and accept the Privacy Policy and Terms of Service.
            </span>
          </label>

          <Button onClick={handleConsentAccept} className="w-full" disabled={!consentChecked}>
            Accept & Continue
          </Button>
        </div>
      </Modal>
    </div>
  );
};
