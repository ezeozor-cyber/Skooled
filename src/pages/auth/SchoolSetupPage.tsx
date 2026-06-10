import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Building2, Palette, Users, Upload, Bot, Check, ChevronRight, ChevronLeft, GraduationCap } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';

const STEPS = [
  { title: 'School Details', icon: Building2, description: 'Basic information about your school' },
  { title: 'Brand & Logo', icon: Palette, description: 'Customise your school\'s look' },
  { title: 'Admin Users', icon: Users, description: 'Add your principal and admins' },
  { title: 'Learner Register', icon: Upload, description: 'Import your learner data' },
  { title: 'AI Assistant', icon: Bot, description: 'Set up your 24/7 AI assistant' },
];

const PRESET_COLORS = [
  { name: 'Purple', primary: '#534AB7', secondary: '#1D9E75' },
  { name: 'Navy', primary: '#1E3A5F', secondary: '#2196F3' },
  { name: 'Forest', primary: '#2D6A4F', secondary: '#40916C' },
  { name: 'Crimson', primary: '#9B2226', secondary: '#E9C46A' },
  { name: 'Gold', primary: '#B5800D', secondary: '#185FA5' },
];

const PROVINCES = ['Gauteng', 'Western Cape', 'KwaZulu-Natal', 'Eastern Cape', 'Limpopo', 'Mpumalanga', 'North West', 'Free State', 'Northern Cape'];

export const SchoolSetupPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [primaryColor, setPrimaryColor] = useState('#534AB7');
  const [secondaryColor, setSecondaryColor] = useState('#1D9E75');
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [schoolName, setSchoolName] = useState('');
  const { register, handleSubmit } = useForm();

  const next = () => setStep(s => Math.min(STEPS.length - 1, s + 1));
  const prev = () => setStep(s => Math.max(0, s - 1));

  const handlePreset = (i: number) => {
    setSelectedPreset(i);
    setPrimaryColor(PRESET_COLORS[i].primary);
    setSecondaryColor(PRESET_COLORS[i].secondary);
  };

  const handleFinish = () => {
    toast.success('School setup complete! Redirecting to dashboard...');
    setTimeout(() => navigate('/management'), 1500);
  };

  return (
    <div className="min-h-screen bg-brand-bg-secondary flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <div className="w-10 h-10 bg-brand-purple rounded-xl flex items-center justify-center">
              <GraduationCap size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold font-display text-brand-purple">Skooled</span>
          </div>
          <h2 className="text-lg font-semibold text-brand-text-primary font-display">School Setup Wizard</h2>
          <p className="text-sm text-brand-text-secondary">Get your school live in 5 minutes</p>
        </div>

        {/* Progress */}
        <div className="flex items-center mb-6">
          {STEPS.map((s, i) => (
            <div key={i} className="flex items-center flex-1">
              <motion.div
                animate={i <= step ? { backgroundColor: primaryColor, scale: 1.1 } : { backgroundColor: '#E5E7EB', scale: 1 }}
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={i <= step ? { color: '#fff' } : { color: '#6B7280' }}
              >
                {i < step ? <Check size={14} /> : i + 1}
              </motion.div>
              {i < STEPS.length - 1 && (
                <div className="flex-1 h-0.5 mx-1" style={{ backgroundColor: i < step ? primaryColor : '#E5E7EB' }} />
              )}
            </div>
          ))}
        </div>

        {/* Step card */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          className="bg-white rounded-card shadow-card p-6"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${primaryColor}15` }}>
              {(() => { const Icon = STEPS[step].icon; return <Icon size={20} style={{ color: primaryColor }} />; })()}
            </div>
            <div>
              <h3 className="font-semibold text-brand-text-primary font-display">{STEPS[step].title}</h3>
              <p className="text-xs text-brand-text-secondary">{STEPS[step].description}</p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="step0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <Input label="School Name" placeholder="e.g. St Mary's College" value={schoolName} onChange={e => setSchoolName(e.target.value)} />
                <Select label="School Type" options={[{ value: 'primary', label: 'Primary School' }, { value: 'secondary', label: 'Secondary School (High School)' }, { value: 'combined', label: 'Combined School' }, { value: 'special', label: 'Special Needs School' }]} />
                <Select label="Province" options={PROVINCES.map(p => ({ value: p.toLowerCase(), label: p }))} />
                <div className="grid grid-cols-2 gap-3">
                  <Input label="Phone" type="tel" placeholder="+27 11 123 4567" />
                  <Input label="Email" type="email" placeholder="admin@school.co.za" />
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-brand-text-primary mb-2">School Logo</label>
                  <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-brand-purple transition-colors cursor-pointer">
                    <Upload size={24} className="mx-auto text-brand-text-secondary mb-2" />
                    <p className="text-sm text-brand-text-secondary">Click or drag to upload logo</p>
                    <p className="text-xs text-brand-text-secondary mt-1">PNG, SVG, max 2MB</p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-text-primary mb-2">Theme Presets</label>
                  <div className="grid grid-cols-5 gap-2">
                    {PRESET_COLORS.map((p, i) => (
                      <button key={i} onClick={() => handlePreset(i)} className={`p-2 rounded-xl border-2 transition-all ${selectedPreset === i ? 'border-brand-purple shadow-sm' : 'border-transparent'}`}>
                        <div className="w-full h-6 rounded-lg mb-1" style={{ background: `linear-gradient(135deg, ${p.primary}, ${p.secondary})` }} />
                        <p className="text-[9px] text-center text-brand-text-secondary">{p.name}</p>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Primary Colour</label>
                    <div className="flex gap-2 items-center">
                      <input type="color" value={primaryColor} onChange={e => setPrimaryColor(e.target.value)} className="w-10 h-10 rounded-lg cursor-pointer border-0" />
                      <Input value={primaryColor} onChange={e => setPrimaryColor(e.target.value)} className="text-xs" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Secondary Colour</label>
                    <div className="flex gap-2 items-center">
                      <input type="color" value={secondaryColor} onChange={e => setSecondaryColor(e.target.value)} className="w-10 h-10 rounded-lg cursor-pointer border-0" />
                      <Input value={secondaryColor} onChange={e => setSecondaryColor(e.target.value)} className="text-xs" />
                    </div>
                  </div>
                </div>
                {/* Live preview */}
                <div className="rounded-xl overflow-hidden border border-gray-100">
                  <div className="p-3 flex items-center gap-2 text-white text-sm font-medium" style={{ backgroundColor: primaryColor }}>
                    <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center text-xs">{schoolName.charAt(0) || 'S'}</div>
                    <span>{schoolName || 'Your School'}</span>
                  </div>
                  <div className="p-3 bg-white">
                    <div className="flex gap-2">
                      {['Home', 'Results', 'Messages', 'Pay'].map(t => (
                        <div key={t} className="flex-1 text-center py-1 rounded-lg text-[10px]" style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}>{t}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="bg-[#F8F7FF] rounded-xl p-3 text-sm text-brand-text-secondary">
                  The principal will receive an email invite to complete their profile.
                </div>
                <Input label="Principal's Full Name" placeholder="e.g. Mrs Patricia Mahlangu" />
                <Input label="Principal's Email" type="email" placeholder="principal@school.co.za" />
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-sm font-medium text-brand-text-primary mb-3">Additional Admin Users</p>
                  <Button variant="outline" size="sm" leftIcon={<Users size={14} />}>+ Add Another Admin</Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="bg-[#F8F7FF] rounded-xl p-3 text-sm text-brand-text-secondary">
                  Upload a CSV with columns: Learner Number, Full Name, Grade, Class, Parent Email, Parent Phone
                </div>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-brand-purple transition-colors cursor-pointer">
                  <Upload size={32} className="mx-auto text-brand-text-secondary mb-3" />
                  <p className="text-sm font-medium text-brand-text-primary">Click to upload learner register</p>
                  <p className="text-xs text-brand-text-secondary mt-1">CSV format · Max 5MB · Up to 5,000 learners</p>
                </div>
                <Button variant="ghost" size="sm" className="w-full text-brand-purple">Download CSV template</Button>
                <div className="flex items-center gap-2 text-xs text-brand-text-secondary">
                  <Check size={14} className="text-brand-teal" />
                  <span>Alternatively, skip and add learners manually after setup</span>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-sm text-emerald-800">
                  <strong>🤖 AI Assistant powered by Go High Level</strong> — Upload your school documents and the AI will answer parent questions 24/7.
                </div>
                <div>
                  <p className="text-sm font-medium text-brand-text-primary mb-2">Upload school documents</p>
                  {['School Handbook', 'Fee Schedule', 'Term Dates', 'Uniform Policy', 'Transport Info', 'FAQ Document'].map(doc => (
                    <div key={doc} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="text-sm text-brand-text-secondary">{doc}</span>
                      <button className="text-xs text-brand-purple hover:underline">Upload</button>
                    </div>
                  ))}
                </div>
                <Input label="GHL Widget Code / URL" placeholder="https://widget.gohighlevel.com/..." />
                <div className="flex items-center justify-between py-3 border border-gray-100 rounded-xl px-3">
                  <div>
                    <p className="text-sm font-medium text-brand-text-primary">Enable AI Assistant</p>
                    <p className="text-xs text-brand-text-secondary">Go live with the 24/7 parent assistant</p>
                  </div>
                  <button className="w-12 h-6 bg-brand-teal rounded-full relative">
                    <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <Button variant="ghost" onClick={prev} disabled={step === 0} leftIcon={<ChevronLeft size={16} />}>Back</Button>
            <span className="text-xs text-brand-text-secondary">{step + 1} / {STEPS.length}</span>
            {step < STEPS.length - 1 ? (
              <Button onClick={next} rightIcon={<ChevronRight size={16} />} style={{ backgroundColor: primaryColor }}>Next</Button>
            ) : (
              <Button onClick={handleFinish} style={{ backgroundColor: primaryColor }}>Go Live! 🚀</Button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
