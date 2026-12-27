import { useState } from 'react';
import { Search, Package, Brush } from 'lucide-react';
import api from '../api/axios';

export default function TrackPage() {
  const [mode, setMode] = useState('commission');
  const [code, setCode] = useState('');
  const [email, setEmail] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);
    try {
      if (mode === 'commission') {
        const res = await api.get('/commissions/track', { params: { code, email } });
        setResult({ type: 'commission', data: res.data });
      } else {
        const res = await api.get('/orders/track', { params: { orderNumber: code, email } });
        setResult({ type: 'order', data: res.data });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'No matching record found.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[80vh] py-16 px-4 max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <span className="text-xs uppercase tracking-[0.25em] text-accent-red font-semibold">
          Collector Portal
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-2">
          Track Your Artwork
        </h1>
        <p className="text-sm text-muted-light dark:text-muted-dark mt-2">
          Check live studio progress on your customised commission or gallery order.
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15 space-y-6">
        <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-canvas-light dark:bg-canvas-dark border border-ink-light/10 dark:border-ink-dark/15">
          <button
            type="button"
            onClick={() => {
              setMode('commission');
              setResult(null);
              setError('');
            }}
            className={`py-2 rounded-full text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
              mode === 'commission'
                ? 'bg-accent-red text-white'
                : 'text-muted-light dark:text-muted-dark'
            }`}
          >
            <Brush className="w-3.5 h-3.5" />
            Commission
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('order');
              setResult(null);
              setError('');
            }}
            className={`py-2 rounded-full text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
              mode === 'order'
                ? 'bg-accent-red text-white'
                : 'text-muted-light dark:text-muted-dark'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            Gallery Order
          </button>
        </div>

        <form onSubmit={handleTrack} className="space-y-4">
          <div>
            <label className="block text-xs font-medium mb-1">
              {mode === 'commission' ? 'Commission Code (e.g. COM-A1B2C3)' : 'Order Number (e.g. ORD-9012AB)'}
            </label>
            <input
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={mode === 'commission' ? 'COM-A1B2C3' : 'ORD-9012AB'}
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Collector Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="aarav@collector.in"
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
            />
          </div>

          {error && (
            <p className="text-xs text-accent-red font-medium">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-accent-red text-white text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-accent-crimson transition-colors"
          >
            <Search className="w-3.5 h-3.5" />
            {loading ? 'Searching...' : 'Check Status'}
          </button>
        </form>

        {result && result.type === 'commission' && (
          <div className="p-5 rounded-2xl bg-canvas-light dark:bg-canvas-dark border border-accent-red/30 space-y-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="font-serif text-xl font-semibold">{result.data.trackingCode}</span>
              <span className="px-3 py-1 rounded-full bg-accent-red/15 text-accent-red font-semibold">
                {result.data.status}
              </span>
            </div>
            <p className="text-muted-light dark:text-muted-dark">
              {result.data.style} · {result.data.size} · {result.data.framingOption}
            </p>
            <p>
              Estimated Total:{' '}
              <strong>₹{Number(result.data.estimatedPrice).toLocaleString('en-IN')}</strong>
            </p>
          </div>
        )}

        {result && result.type === 'order' && (
          <div className="p-5 rounded-2xl bg-canvas-light dark:bg-canvas-dark border border-accent-red/30 space-y-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="font-serif text-xl font-semibold">{result.data.orderNumber}</span>
              <span className="px-3 py-1 rounded-full bg-accent-red/15 text-accent-red font-semibold">
                {result.data.orderStatus}
              </span>
            </div>
            <p>
              Total: <strong>₹{Number(result.data.totalAmount).toLocaleString('en-IN')}</strong> (
              {result.data.paymentStatus})
            </p>
            <p className="text-muted-light dark:text-muted-dark">
              Items: {result.data.items?.map((i) => i.title).join(', ')}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
