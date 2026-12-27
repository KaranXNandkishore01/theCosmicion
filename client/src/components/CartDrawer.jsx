import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, CreditCard, CheckCircle2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import api from '../api/axios';

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQuantity, clearCart, totalAmount } =
    useCart();
  const [step, setStep] = useState('cart'); // 'cart' | 'checkout' | 'success'
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [orderResult, setOrderResult] = useState(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'India',
  });

  const handleCheckout = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const payloadItems = items.map((i) => ({
        artworkId: i._id,
        quantity: i.quantity,
      }));
      const intentRes = await api.post('/orders/create-payment-intent', {
        items: payloadItems,
      });

      const orderRes = await api.post('/orders', {
        customerInfo: form,
        items: payloadItems,
        paymentIntentId: intentRes.data.paymentIntentId,
      });

      setOrderResult(orderRes.data);
      clearCart();
      setStep('success');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to complete checkout. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      if (step === 'success') setStep('cart');
      setError('');
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-canvas-light dark:bg-surface-dark border-l border-ink-light/15 dark:border-ink-dark/15 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-ink-light/10 dark:border-ink-dark/15 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl font-semibold">
                  {step === 'cart'
                    ? 'Collector Cart'
                    : step === 'checkout'
                    ? 'Delivery & Payment'
                    : 'Order Confirmed'}
                </h2>
                <p className="text-xs text-muted-light dark:text-muted-dark">
                  {step === 'cart' && `${items.length} piece(s) selected`}
                  {step === 'checkout' && 'Insured pan-India & global courier'}
                  {step === 'success' && 'Certificate of Authenticity included'}
                </p>
              </div>
              <button
                onClick={resetAndClose}
                className="p-2 rounded-full border border-ink-light/15 dark:border-ink-dark/15 hover:border-accent-red"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {step === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="text-center py-20 space-y-3">
                      <p className="font-serif text-2xl text-muted-light dark:text-muted-dark">
                        Your collector cart is empty
                      </p>
                      <p className="text-xs text-muted-light dark:text-muted-dark">
                        Browse the gallery catalogue to acquire an original sketch or archival print.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {items.map((item) => (
                        <div
                          key={item._id}
                          className="flex gap-4 p-3.5 rounded-2xl bg-surface-light dark:bg-canvas-dark border border-ink-light/10 dark:border-ink-dark/15"
                        >
                          <img
                            src={item.images?.[0]}
                            alt={item.title}
                            className="w-20 h-24 object-cover rounded-xl shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] uppercase tracking-wider text-accent-red font-semibold">
                              {item.medium} · {item.isOriginal ? 'Original' : 'Print'}
                            </p>
                            <h4 className="font-serif text-lg font-semibold truncate">
                              {item.title}
                            </h4>
                            <p className="text-sm font-semibold mt-0.5">
                              ₹{Number(item.price).toLocaleString('en-IN')}
                            </p>

                            <div className="mt-2.5 flex items-center justify-between">
                              {item.isOriginal ? (
                                <span className="text-[11px] text-muted-light dark:text-muted-dark">
                                  1 of 1 Edition
                                </span>
                              ) : (
                                <div className="inline-flex items-center gap-2 border border-ink-light/15 dark:border-ink-dark/15 rounded-full px-2 py-0.5">
                                  <button
                                    onClick={() => updateQuantity(item._id, -1)}
                                    className="p-0.5"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="text-xs font-medium">{item.quantity}</span>
                                  <button
                                    onClick={() => updateQuantity(item._id, 1)}
                                    className="p-0.5"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                              )}
                              <button
                                onClick={() => removeFromCart(item._id)}
                                className="text-muted-light hover:text-accent-red transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {step === 'checkout' && (
                <form id="checkout-form" onSubmit={handleCheckout} className="space-y-4">
                  {error && (
                    <div className="p-3 rounded-xl bg-accent-red/15 text-accent-red text-xs">
                      {error}
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-medium mb-1">Full Name *</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Aarav Mehta"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-surface-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium mb-1">Email *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="aarav@example.in"
                        className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-surface-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Mobile Number</label>
                      <input
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98200 12345"
                        className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-surface-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Delivery Address *</label>
                    <input
                      required
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="14, Kala Ghoda, Fort"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-surface-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-medium mb-1">City *</label>
                      <input
                        required
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="Mumbai"
                        className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-surface-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">PIN Code *</label>
                      <input
                        required
                        value={form.postalCode}
                        onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                        placeholder="400001"
                        className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-surface-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Country *</label>
                      <input
                        required
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-surface-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
                      />
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-accent-red/10 border border-accent-red/30 text-xs flex items-start gap-2.5">
                    <CreditCard className="w-4 h-4 text-accent-red shrink-0 mt-0.5" />
                    <span>
                      Razorpay / UPI &amp; Stripe integration-ready checkout. Submitting confirms
                      your order &amp; reserves original pieces immediately.
                    </span>
                  </div>
                </form>
              )}

              {step === 'success' && orderResult && (
                <div className="text-center py-10 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="font-serif text-3xl font-semibold">Thank You, Collector</h3>
                  <p className="text-sm text-muted-light dark:text-muted-dark">
                    Your order{' '}
                    <span className="font-semibold text-ink-light dark:text-ink-dark">
                      {orderResult.orderNumber}
                    </span>{' '}
                    has been confirmed.
                  </p>
                  <div className="p-4 rounded-2xl bg-surface-light dark:bg-canvas-dark border border-ink-light/10 dark:border-ink-dark/15 text-left text-xs space-y-1.5">
                    <p>
                      <span className="text-muted-light dark:text-muted-dark">Total Paid:</span>{' '}
                      <span className="font-semibold">
                        ₹{Number(orderResult.totalAmount).toLocaleString('en-IN')}
                      </span>
                    </p>
                    <p>
                      <span className="text-muted-light dark:text-muted-dark">Status:</span>{' '}
                      <span className="font-semibold text-accent-red">
                        {orderResult.orderStatus}
                      </span>
                    </p>
                    <p>
                      <span className="text-muted-light dark:text-muted-dark">Email:</span>{' '}
                      {orderResult.customerInfo?.email}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {step !== 'success' && items.length > 0 && (
              <div className="p-6 border-t border-ink-light/10 dark:border-ink-dark/15 space-y-4 bg-surface-light/80 dark:bg-canvas-dark/80">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-light dark:text-muted-dark">
                    Subtotal (Complimentary Insured Delivery)
                  </span>
                  <span className="font-serif text-2xl font-bold">
                    ₹{Number(totalAmount).toLocaleString('en-IN')}
                  </span>
                </div>

                {step === 'cart' ? (
                  <button
                    onClick={() => setStep('checkout')}
                    className="w-full py-3.5 rounded-full bg-accent-red text-white text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-accent-crimson transition-colors"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep('cart')}
                      className="px-5 py-3.5 rounded-full border border-ink-light/20 dark:border-ink-dark/20 text-xs font-medium"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="checkout-form"
                      disabled={submitting}
                      className="flex-1 py-3.5 rounded-full bg-accent-red text-white text-sm font-medium hover:bg-accent-crimson disabled:opacity-60"
                    >
                      {submitting
                        ? 'Confirming Order...'
                        : `Pay ₹${Number(totalAmount).toLocaleString('en-IN')}`}
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
