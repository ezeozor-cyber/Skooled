import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Wallet, Clock, CheckCircle, Download, ShoppingCart, Minus, Plus, X } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { PortalHeader } from '@/components/layout/PortalHeader';
import { mockPayments, mockTuckShopItems, mockWallet, mockTuckShopOrders } from '@/lib/mockData';
import { formatCurrency, formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

type PaymentStep = 'choose' | 'card' | 'processing' | 'success';

export const ParentPayments = () => {
  const { user } = useAuthStore();
  const [tab, setTab] = useState<'fees' | 'tuck'>('fees');
  const [payModal, setPayModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<typeof mockPayments[0] | null>(null);
  const [payStep, setPayStep] = useState<PaymentStep>('choose');
  const [payMethod, setPayMethod] = useState<'card' | 'eft' | 'instant'>('card');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [walletBalance, setWalletBalance] = useState(mockWallet.balance_zar);

  const myPayments = mockPayments.filter(p => p.parent_id === user?.id);
  const outstanding = myPayments.filter(p => p.status !== 'paid');
  const history = myPayments.filter(p => p.status === 'paid');

  const openPay = (p: typeof mockPayments[0]) => {
    setSelectedPayment(p);
    setPayStep('choose');
    setPayModal(true);
  };

  const handlePayNow = () => {
    if (payMethod === 'card') {
      setPayStep('card');
    } else {
      setPayStep('processing');
      setTimeout(() => setPayStep('success'), 2000);
    }
  };

  const handleCardSubmit = () => {
    setPayStep('processing');
    // PAYFAST: Redirect to https://www.payfast.co.za/eng/process with merchant_id, amount, item_name, return_url, cancel_url, notify_url
    setTimeout(() => setPayStep('success'), 2200);
  };

  const addToCart = (id: string) => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeFromCart = (id: string) => setCart(c => { const n = { ...c }; if (n[id] > 1) n[id]--; else delete n[id]; return n; });
  const cartTotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = mockTuckShopItems.find(i => i.id === id);
    return sum + (item?.price_zar || 0) * qty;
  }, 0);

  const handlePayFromWallet = () => {
    if (walletBalance < cartTotal) { toast.error('Insufficient wallet balance'); return; }
    setWalletBalance(b => b - cartTotal);
    setCart({});
    toast.success('Order placed! Ready for collection at 10:30.');
  };

  const statusVariant = (s: string): 'danger' | 'warning' | 'success' | 'default' => {
    if (s === 'overdue') return 'danger';
    if (s === 'pending') return 'warning';
    if (s === 'paid') return 'success';
    return 'default';
  };

  return (
    <div className="pb-6">
      <PortalHeader color="#534AB7" title="Payments & Tuck Shop" />

      {/* Wallet card */}
      <div className="px-4 mt-4">
        <Card className="bg-gradient-to-br from-brand-teal to-[#158a65] text-white mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Wallet size={20} />
              </div>
              <div>
                <p className="text-white/80 text-sm">Tuck Shop Wallet</p>
                <p className="text-2xl font-bold font-display">{formatCurrency(walletBalance)}</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="border-white/40 text-white hover:bg-white/20 bg-transparent">
              Top Up
            </Button>
          </div>
        </Card>

        {/* Tabs */}
        <div className="flex bg-white rounded-xl p-1 mb-4 shadow-sm border border-[rgba(83,74,183,0.1)]">
          <button onClick={() => setTab('fees')} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${tab === 'fees' ? 'bg-brand-purple text-white shadow-sm' : 'text-brand-text-secondary'}`}>
            School Fees
          </button>
          <button onClick={() => setTab('tuck')} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${tab === 'tuck' ? 'bg-brand-purple text-white shadow-sm' : 'text-brand-text-secondary'}`}>
            Tuck Shop
          </button>
        </div>

        <AnimatePresence mode="wait">
          {tab === 'fees' && (
            <motion.div key="fees" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="space-y-3">
              {outstanding.map(p => (
                <Card key={p.id} className={p.status === 'overdue' ? 'border border-red-200' : ''}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-brand-text-primary">{p.description}</p>
                      <p className="text-xs text-brand-text-secondary mt-0.5">
                        {p.due_date ? `Due: ${formatDate(p.due_date)}` : ''}
                      </p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <Badge variant={statusVariant(p.status)} dot>{p.status.replace('_', ' ')}</Badge>
                      </div>
                    </div>
                    <div className="text-right ml-3">
                      <p className="text-lg font-bold font-display text-brand-text-primary">{formatCurrency(p.amount_zar)}</p>
                      <Button size="sm" onClick={() => openPay(p)} className="mt-2" color="#534AB7">Pay Now</Button>
                    </div>
                  </div>
                </Card>
              ))}
              {outstanding.length === 0 && <div className="text-center py-8 text-brand-text-secondary text-sm">All payments up to date ✅</div>}

              {history.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-brand-text-secondary mb-2 mt-4">Payment History</h3>
                  {history.map(p => (
                    <Card key={p.id} padding="sm" className="opacity-80">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-brand-text-primary">{p.description}</p>
                          <p className="text-xs text-brand-text-secondary">{p.paid_at ? formatDate(p.paid_at) : ''} · {p.gateway_ref}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-brand-teal">{formatCurrency(p.amount_zar)}</p>
                          <button className="p-1 hover:bg-gray-100 rounded-lg" aria-label="Download receipt"><Download size={14} className="text-brand-text-secondary" /></button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {tab === 'tuck' && (
            <motion.div key="tuck" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="space-y-3">
              <p className="text-sm text-brand-text-secondary">Pre-order for tomorrow. Cutoff: 08:00</p>
              <div className="grid grid-cols-2 gap-3">
                {mockTuckShopItems.map(item => (
                  <Card key={item.id} padding="sm">
                    <div className="text-2xl mb-1.5">{item.emoji}</div>
                    <p className="text-sm font-semibold text-brand-text-primary leading-tight">{item.name}</p>
                    <p className="text-xs text-brand-text-secondary mb-2">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-brand-teal">{formatCurrency(item.price_zar)}</span>
                      {cart[item.id] ? (
                        <div className="flex items-center gap-1.5">
                          <button onClick={() => removeFromCart(item.id)} className="w-6 h-6 bg-red-50 text-brand-danger rounded-full flex items-center justify-center"><Minus size={12} /></button>
                          <span className="text-sm font-bold w-4 text-center">{cart[item.id]}</span>
                          <button onClick={() => addToCart(item.id)} className="w-6 h-6 bg-[#F8F7FF] text-brand-purple rounded-full flex items-center justify-center"><Plus size={12} /></button>
                        </div>
                      ) : (
                        <button onClick={() => addToCart(item.id)} className="w-7 h-7 bg-brand-purple text-white rounded-full flex items-center justify-center"><Plus size={14} /></button>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
              {Object.keys(cart).length > 0 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="fixed bottom-20 md:bottom-4 left-4 right-4 md:left-64 md:right-4">
                  <Card className="bg-brand-purple text-white shadow-modal">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShoppingCart size={16} />
                        <span className="text-sm font-semibold">{Object.values(cart).reduce((a, b) => a + b, 0)} items · {formatCurrency(cartTotal)}</span>
                      </div>
                      <Button size="sm" className="bg-white text-brand-purple hover:bg-white/90" onClick={handlePayFromWallet}>
                        Pay from wallet
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Payment Modal */}
      <Modal isOpen={payModal} onClose={() => setPayModal(false)} title="Make Payment" size="md">
        <div className="p-5">
          <AnimatePresence mode="wait">
            {payStep === 'choose' && (
              <motion.div key="choose" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="bg-[#F8F7FF] rounded-xl p-4 text-center">
                  <p className="text-sm text-brand-text-secondary">Amount Due</p>
                  <p className="text-3xl font-bold font-display text-brand-purple">{formatCurrency(selectedPayment?.amount_zar || 0)}</p>
                  <p className="text-xs text-brand-text-secondary mt-1">{selectedPayment?.description}</p>
                </div>
                <p className="text-sm font-medium text-brand-text-primary">Choose payment method:</p>
                {[{ id: 'card', label: 'Credit / Debit Card', icon: '💳' }, { id: 'eft', label: 'EFT Bank Transfer', icon: '🏦' }, { id: 'instant', label: 'Instant EFT (Peach Payments)', icon: '⚡' }].map(m => (
                  <button key={m.id} onClick={() => setPayMethod(m.id as typeof payMethod)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${payMethod === m.id ? 'border-brand-purple bg-[#F8F7FF]' : 'border-gray-100'}`}>
                    <span className="text-xl">{m.icon}</span>
                    <span className="text-sm font-medium text-brand-text-primary">{m.label}</span>
                  </button>
                ))}
                <Button onClick={handlePayNow} className="w-full">Continue to Pay</Button>
              </motion.div>
            )}

            {payStep === 'card' && (
              <motion.div key="card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                <p className="text-sm font-medium text-brand-text-primary">Card Details</p>
                <Input label="Cardholder Name" placeholder="Name on card" />
                <Input label="Card Number" placeholder="•••• •••• •••• ••••" maxLength={19} />
                <div className="grid grid-cols-2 gap-3">
                  <Input label="Expiry" placeholder="MM/YY" maxLength={5} />
                  <Input label="CVV" type="password" placeholder="•••" maxLength={4} />
                </div>
                {/* PAYFAST: Replace mock flow with PayFast payment gateway. Merchant ID from schools.payfast_merchant_id. Amount from payments.amount_zar. On ITN callback, update payments.status='paid' and payments.gateway_ref */}
                <Button onClick={handleCardSubmit} className="w-full">Pay {formatCurrency(selectedPayment?.amount_zar || 0)}</Button>
              </motion.div>
            )}

            {payStep === 'processing' && (
              <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 flex flex-col items-center gap-4">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-16 h-16 rounded-full border-4 border-brand-purple/20 border-t-brand-purple" />
                <p className="text-sm font-medium text-brand-text-primary">Processing payment...</p>
                <p className="text-xs text-brand-text-secondary">Please do not close this window</p>
              </motion.div>
            )}

            {payStep === 'success' && (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="py-8 flex flex-col items-center gap-3 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}
                  className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center">
                  <CheckCircle size={40} className="text-brand-teal" />
                </motion.div>
                <h3 className="text-lg font-bold font-display text-brand-text-primary">Payment Successful!</h3>
                <p className="text-sm text-brand-text-secondary">Your payment of {formatCurrency(selectedPayment?.amount_zar || 0)} has been processed.</p>
                <p className="text-xs text-brand-text-secondary">Reference: PF-{Date.now().toString().slice(-8)}</p>
                <div className="flex gap-2 mt-2">
                  <Button variant="outline" size="sm" leftIcon={<Download size={14} />}>Download Receipt</Button>
                  <Button size="sm" onClick={() => setPayModal(false)}>Done</Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Modal>
    </div>
  );
};
