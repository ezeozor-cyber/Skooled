import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, BarChart2, MessageCircle, Bot, Palette, Check, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const FEATURES = [
  {
    icon: MessageCircle, title: 'Every conversation, connected',
    desc: 'Direct messaging between parents, teachers and management. Class broadcasts, booking meetings, and real-time notifications — all in one place.',
    color: '#534AB7', side: 'left',
  },
  {
    icon: BarChart2, title: 'Results the moment they\'re marked',
    desc: 'Parents receive instant push notifications when new results are uploaded. View marks, teacher comments, and trend analysis. Download report cards as PDFs.',
    color: '#1D9E75', side: 'right',
  },
  {
    icon: MapPin, title: 'Know where your child is',
    desc: 'Live GPS trip tracker with animated route map. Real-time milestone updates from departure to safe return. Emergency alerts with one tap.',
    color: '#185FA5', side: 'left',
  },
  {
    icon: Bot, title: 'An AI that knows your school',
    desc: 'A 24/7 AI assistant trained on your school\'s handbook, fee schedule, and term dates. Answers parent questions instantly. Books meetings. Sends reminders.',
    color: '#D85A30', side: 'right',
  },
  {
    icon: Palette, title: 'Your school\'s brand, not ours',
    desc: 'Complete white-label theming. Your logo, your colours, your name. Parents see your brand throughout — not ours. Available in 5 preset themes or fully custom.',
    color: '#EF9F27', side: 'left',
  },
];

const TIERS = [
  {
    name: 'Starter', price: 'R890', period: '/mo', desc: 'For smaller schools',
    features: ['Up to 150 learners', 'Parent & teacher portals', 'Messaging & broadcasts', 'Results & reports', 'Basic AI assistant'],
    cta: 'Get started', color: '#534AB7',
  },
  {
    name: 'Growth', price: 'R2,490', period: '/mo', desc: 'Most popular',
    features: ['Up to 600 learners', 'All portals (student, management)', 'GPS trip tracker', 'Payment integration (PayFast)', 'Full AI assistant', 'WhatsApp notifications'],
    cta: 'Start free trial', color: '#1D9E75', featured: true,
  },
  {
    name: 'Elite', price: 'R5,490', period: '/mo', desc: 'For large schools & circuits',
    features: ['Unlimited learners', 'Multi-campus management', 'Custom AI training', 'Dedicated account manager', 'SLA guarantee', 'Custom integrations'],
    cta: 'Contact sales', color: '#185FA5',
  },
];

const TESTIMONIALS = [
  { quote: 'Skooled transformed how we communicate with parents. Our open rates went from 40% to 91% overnight.', name: 'Dr M. Nkosi', title: 'Principal, Sandton College', initials: 'MN', color: '#534AB7' },
  { quote: "The GPS trip tracker alone is worth it. Parents are calm, teachers are focused, and we have zero panic calls during excursions.", name: 'Mrs J. Botha', title: 'Deputy Principal, Cape Town Academy', initials: 'JB', color: '#1D9E75' },
  { quote: "Our fee collection improved by 34% in the first term after switching to Skooled's integrated payment system.", name: 'Mr K. Dlamini', title: 'Finance Manager, Durban Heights High', initials: 'KD', color: '#D85A30' },
];

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-body">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-brand-purple rounded-xl flex items-center justify-center">
              <GraduationCap size={16} className="text-white" />
            </div>
            <span className="text-xl font-bold font-display text-brand-purple">Skooled</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-brand-text-secondary">
            <a href="#features" className="hover:text-brand-text-primary transition-colors">Features</a>
            <a href="#pricing" className="hover:text-brand-text-primary transition-colors">Pricing</a>
            <a href="#about" className="hover:text-brand-text-primary transition-colors">About</a>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>Sign in</Button>
            <Button size="sm" onClick={() => navigate('/setup')}>Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-24 pb-16 px-4" style={{ background: 'linear-gradient(135deg, #F8F7FF 0%, #f0fdf9 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-3 py-1.5 shadow-sm border border-[rgba(83,74,183,0.1)] mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-xs font-medium text-brand-purple">Now available in South Africa</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold font-display text-brand-text-primary leading-tight mb-4">
                Get<br /><span className="text-brand-purple">Skooled.</span>
              </h1>
              <p className="text-xl text-brand-text-secondary leading-relaxed mb-8">
                South Africa's first school super-app. GPS tracking, AI assistant, payments, results — one platform. <strong className="text-brand-text-primary">Your school's brand.</strong>
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" onClick={() => navigate('/setup')} rightIcon={<ChevronRight size={16} />}>
                  Book a free demo
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/login')}>
                  View demo app →
                </Button>
              </div>
              <div className="flex items-center gap-6 mt-8 text-sm text-brand-text-secondary">
                <span>✅ No setup fee</span>
                <span>✅ 30-day free trial</span>
                <span>✅ Cancel anytime</span>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}>
              <div className="bg-white rounded-3xl shadow-modal p-4 max-w-xs mx-auto">
                <div className="rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #534AB7, #1D9E75)' }}>
                  <div className="p-4 text-white">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center text-sm font-bold">S</div>
                      <span className="font-semibold text-sm">St Mary's College</span>
                    </div>
                    <p className="text-2xl font-bold font-display">72%</p>
                    <p className="text-white/80 text-xs">Term average · 6 subjects</p>
                  </div>
                  <div className="bg-white p-4 space-y-2">
                    {[{ subj: 'Mathematics', score: 72 }, { subj: 'History', score: 81 }, { subj: 'Life Sciences', score: 76 }].map(s => (
                      <div key={s.subj}>
                        <div className="flex justify-between text-xs mb-0.5">
                          <span className="text-brand-text-secondary">{s.subj}</span>
                          <span className="font-semibold text-brand-purple">{s.score}%</span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full">
                          <div className="h-full rounded-full bg-brand-purple" style={{ width: `${s.score}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 px-4">
        <div className="max-w-5xl mx-auto space-y-16">
          {FEATURES.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className={`grid md:grid-cols-2 gap-8 items-center ${f.side === 'right' ? 'md:flex-row-reverse' : ''}`}>
              <div className={f.side === 'right' ? 'md:order-2' : ''}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ backgroundColor: `${f.color}15` }}>
                  <f.icon size={24} style={{ color: f.color }} />
                </div>
                <h2 className="text-2xl font-bold font-display text-brand-text-primary mb-3">{f.title}</h2>
                <p className="text-brand-text-secondary leading-relaxed">{f.desc}</p>
              </div>
              <div className={`${f.side === 'right' ? 'md:order-1' : ''} h-40 rounded-2xl flex items-center justify-center`}
                style={{ background: `linear-gradient(135deg, ${f.color}10, ${f.color}05)`, border: `1px solid ${f.color}20` }}>
                <f.icon size={64} style={{ color: `${f.color}40` }} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 px-4 bg-[#F8F7FF]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold font-display text-brand-text-primary mb-2">Simple, transparent pricing</h2>
            <p className="text-brand-text-secondary">All plans include a 30-day free trial. No credit card required.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TIERS.map(tier => (
              <motion.div key={tier.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className={`bg-white rounded-card p-6 ${tier.featured ? 'ring-2 ring-brand-teal shadow-modal relative' : 'shadow-card'}`}>
                {tier.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-teal text-white text-xs font-bold px-3 py-1 rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <div className="mb-4">
                  <h3 className="text-lg font-bold font-display text-brand-text-primary">{tier.name}</h3>
                  <p className="text-xs text-brand-text-secondary">{tier.desc}</p>
                </div>
                <div className="mb-5">
                  <span className="text-4xl font-bold font-display text-brand-text-primary">{tier.price}</span>
                  <span className="text-brand-text-secondary">{tier.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-brand-text-secondary">
                      <Check size={14} style={{ color: tier.color }} className="flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button style={{ backgroundColor: tier.color }} className="w-full" onClick={() => navigate('/setup')}>
                  {tier.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold font-display text-center mb-8 text-brand-text-primary">What school leaders say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card>
                  <p className="text-brand-text-secondary text-sm leading-relaxed mb-4 italic">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: t.color }}>
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-brand-text-primary">{t.name}</p>
                      <p className="text-xs text-brand-text-secondary">{t.title}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-text-primary text-white py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-brand-purple rounded-xl flex items-center justify-center">
                  <GraduationCap size={16} />
                </div>
                <span className="text-lg font-bold font-display">Skooled</span>
              </div>
              <p className="text-white/60 text-sm">Your school, connected.</p>
            </div>
            {[
              { title: 'Product', links: ['Features', 'Pricing', 'Demo', 'Changelog'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
              { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'POPIA', 'Data Processing'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="font-semibold text-sm mb-3">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(l => <li key={l}><a href="#" className="text-white/60 text-sm hover:text-white transition-colors">{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
            <p>© 2025 Skooled (Pty) Ltd. All rights reserved.</p>
            <p>hello@skooled.app · Built with ❤️ in South Africa 🇿🇦</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
