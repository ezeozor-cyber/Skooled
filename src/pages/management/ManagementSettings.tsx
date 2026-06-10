import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Bot, Eye, ToggleLeft, ToggleRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/store/authStore';
import { useSchoolStore } from '@/store/schoolStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { PortalHeader } from '@/components/layout/PortalHeader';

const PRESET_THEMES = [
  { name: 'Purple', primary: '#534AB7', secondary: '#1D9E75' },
  { name: 'Navy', primary: '#1E3A5F', secondary: '#2196F3' },
  { name: 'Forest', primary: '#2D6A4F', secondary: '#40916C' },
  { name: 'Crimson', primary: '#9B2226', secondary: '#E9C46A' },
  { name: 'Gold', primary: '#B5800D', secondary: '#185FA5' },
];

const AI_DOCS = [
  { name: 'School Handbook', uploaded: true },
  { name: 'Fee Schedule 2025', uploaded: true },
  { name: 'Term Dates 2025', uploaded: true },
  { name: 'Uniform Policy', uploaded: false },
  { name: 'Transport Information', uploaded: false },
  { name: 'FAQ Document', uploaded: false },
];

export const ManagementSettings = () => {
  const { school } = useAuthStore();
  const { updateBranding } = useSchoolStore();
  const [primary, setPrimary] = useState(school?.primary_color || '#534AB7');
  const [secondary, setSecondary] = useState(school?.secondary_color || '#1D9E75');
  const [aiLive, setAiLive] = useState(school?.ai_live || false);
  const [previewChat, setPreviewChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const color = '#185FA5';

  const handleColorChange = (p: string, s: string) => {
    setPrimary(p); setSecondary(s);
    updateBranding(p, s);
  };

  return (
    <div className="pb-6">
      <PortalHeader color={color} title="School Settings" />

      <div className="px-4 mt-4 space-y-4 md:px-6">
        {/* Branding */}
        <Card>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-4 font-display">School Branding</h3>

          {/* Logo */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-brand-text-primary mb-1.5">School Logo</label>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 flex items-center gap-3 hover:border-brand-purple transition-colors cursor-pointer">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xl" style={{ backgroundColor: primary }}>
                {school?.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm text-brand-text-secondary">Click to upload logo</p>
                <p className="text-xs text-brand-text-secondary">PNG, SVG · recommended 200×200px</p>
              </div>
              <Upload size={16} className="text-brand-text-secondary ml-auto" />
            </div>
          </div>

          {/* Theme presets */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-brand-text-primary mb-2">Colour Themes</label>
            <div className="flex gap-2">
              {PRESET_THEMES.map((t, i) => (
                <button key={i} onClick={() => handleColorChange(t.primary, t.secondary)}
                  className={`flex-1 p-2 rounded-xl border-2 transition-all ${primary === t.primary ? 'border-brand-purple shadow-sm' : 'border-transparent'}`}>
                  <div className="w-full h-5 rounded-lg mb-1" style={{ background: `linear-gradient(135deg, ${t.primary}, ${t.secondary})` }} />
                  <p className="text-[9px] text-center text-brand-text-secondary">{t.name}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Custom colour pickers */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Primary</label>
              <div className="flex gap-2 items-center">
                <input type="color" value={primary} onChange={e => handleColorChange(e.target.value, secondary)} className="w-10 h-10 rounded-lg border-0 cursor-pointer" />
                <Input value={primary} onChange={e => handleColorChange(e.target.value, secondary)} className="text-xs" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-text-primary mb-1.5">Secondary</label>
              <div className="flex gap-2 items-center">
                <input type="color" value={secondary} onChange={e => handleColorChange(primary, e.target.value)} className="w-10 h-10 rounded-lg border-0 cursor-pointer" />
                <Input value={secondary} onChange={e => handleColorChange(primary, e.target.value)} className="text-xs" />
              </div>
            </div>
          </div>

          {/* Live preview */}
          <div className="rounded-xl overflow-hidden border border-gray-100">
            <div className="px-3 py-2 flex items-center gap-2 text-white text-xs font-medium" style={{ backgroundColor: primary }}>
              <div className="w-5 h-5 bg-white/20 rounded-md flex items-center justify-center text-[9px] font-bold">
                {school?.name.charAt(0)}
              </div>
              <span className="truncate">{school?.name}</span>
            </div>
            <div className="p-2 bg-white flex gap-1.5">
              {['Home', 'Results', 'Pay', 'Messages'].map(t => (
                <div key={t} className="flex-1 text-center py-1 rounded-lg text-[9px] font-medium" style={{ backgroundColor: `${primary}15`, color: primary }}>{t}</div>
              ))}
            </div>
          </div>
        </Card>

        {/* AI Assistant */}
        <Card>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-4 font-display">AI Assistant (GHL Integration)</h3>

          <div className="space-y-3">
            <Input label="GHL Widget URL" placeholder="https://widget.gohighlevel.com/..." />

            <div>
              <p className="text-sm font-medium text-brand-text-primary mb-2">Uploaded Documents</p>
              {AI_DOCS.map(doc => (
                <div key={doc.name} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${doc.uploaded ? 'bg-brand-teal' : 'bg-gray-300'}`} />
                    <span className="text-sm text-brand-text-secondary">{doc.name}</span>
                  </div>
                  <button className="text-xs text-brand-purple hover:underline">{doc.uploaded ? 'Re-upload' : 'Upload'}</button>
                </div>
              ))}
            </div>

            {/* Test agent chat */}
            <div>
              <Button variant="outline" size="sm" leftIcon={<Eye size={14} />} onClick={() => setPreviewChat(p => !p)} className="w-full mb-2">
                {previewChat ? 'Hide' : 'Test'} AI Agent Preview
              </Button>
              {previewChat && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="bg-gray-50 rounded-xl overflow-hidden">
                  <div className="p-3 flex items-center gap-2 text-white text-xs" style={{ backgroundColor: primary }}>
                    <Bot size={14} /> AI Preview Mode
                  </div>
                  <div className="p-3 min-h-[80px]">
                    <div className="bg-white rounded-xl p-2 text-xs text-brand-text-secondary shadow-sm mb-2">
                      Hi! I'm the {school?.name} AI assistant. How can I help you?
                    </div>
                  </div>
                  <div className="p-2 border-t border-gray-200 flex gap-2">
                    <input value={chatInput} onChange={e => setChatInput(e.target.value)} placeholder="Test a question..."
                      className="flex-1 text-xs rounded-lg border border-gray-200 px-2 py-1.5 focus:outline-none" />
                    <button onClick={() => { toast.success('AI response received'); setChatInput(''); }} className="px-2 py-1.5 text-white rounded-lg text-xs" style={{ backgroundColor: primary }}>
                      Send
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Go Live toggle */}
            <div className="flex items-center justify-between p-3 border border-gray-100 rounded-xl">
              <div>
                <p className="text-sm font-semibold text-brand-text-primary">AI Assistant Live</p>
                <p className="text-xs text-brand-text-secondary">{aiLive ? 'Parents can now use the AI assistant' : 'Currently disabled for parents'}</p>
              </div>
              <button onClick={() => { setAiLive(l => !l); toast.success(aiLive ? 'AI disabled' : 'AI assistant is now live!'); }}>
                {aiLive ? <ToggleRight size={32} className="text-brand-teal" /> : <ToggleLeft size={32} className="text-gray-400" />}
              </button>
            </div>
          </div>
        </Card>

        {/* POPIA */}
        <Card>
          <h3 className="text-sm font-semibold text-brand-text-primary mb-3 font-display">POPIA Compliance Centre</h3>
          <div className="space-y-2">
            {[
              { label: 'Consent Log', desc: '487 consents recorded', action: 'View' },
              { label: 'DSAR Requests', desc: '0 pending requests', action: 'Manage' },
              { label: 'Data Deletion Tool', desc: 'Remove learner data on request', action: 'Open' },
              { label: 'Privacy Policy', desc: 'Last updated: 1 Jan 2025', action: 'Edit' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-brand-text-primary">{item.label}</p>
                  <p className="text-xs text-brand-text-secondary">{item.desc}</p>
                </div>
                <Button variant="ghost" size="sm" className="text-brand-purple" onClick={() => toast.success(`Opening ${item.label}`)}>{item.action}</Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
