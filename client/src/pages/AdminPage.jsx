import { useEffect, useState } from 'react';
import {
  Plus,
  Trash2,
  LogOut,
  IndianRupee,
  Brush,
  Image as ImageIcon,
  Download,
  CheckCircle,
  Lock,
} from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const COMMISSION_STATUSES = ['Pending', 'Sketching', 'Review', 'Shipped'];
const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered'];

export default function AdminPage() {
  const { user, loading: authLoading, login, logout } = useAuth();
  const [email, setEmail] = useState('cosmic_admin');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState('artworks');
  const [artworks, setArtworks] = useState([]);
  const [commissions, setCommissions] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);

  const [newArt, setNewArt] = useState({
    title: '',
    description: '',
    medium: 'Graphite',
    category: 'Portrait',
    dimensions: '29.7 × 42 cm (A3)',
    paperType: '300gsm Arches Hot-Pressed Cotton',
    price: 25000,
    isOriginal: true,
    inStock: true,
    imageUrl: '',
  });
  const [artFile, setArtFile] = useState(null);

  const loadDashboardData = async () => {
    try {
      const [artRes, comRes, ordRes] = await Promise.all([
        api.get('/artworks'),
        api.get('/commissions'),
        api.get('/orders'),
      ]);
      setArtworks(artRes.data);
      setCommissions(comRes.data);
      setOrders(ordRes.data);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') {
      loadDashboardData();
    }
  }, [user]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      const loggedIn = await login(email, password);
      if (loggedIn.role !== 'admin') {
        setAuthError('This account does not have artist/admin privileges.');
      }
    } catch (err) {
      setAuthError(err.response?.data?.message || 'Invalid credentials');
    }
  };

  const handleAddArtwork = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.entries(newArt).forEach(([k, v]) => {
        if (k !== 'imageUrl') formData.append(k, String(v));
      });
      if (artFile) {
        formData.append('images', artFile);
      } else if (newArt.imageUrl) {
        formData.append('images', newArt.imageUrl);
      }
      await api.post('/artworks', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setShowAddForm(false);
      setArtFile(null);
      loadDashboardData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add artwork');
    }
  };

  const toggleSold = async (art) => {
    await api.put(`/artworks/${art._id}`, { inStock: !art.inStock });
    loadDashboardData();
  };

  const deleteArtwork = async (id) => {
    if (!window.confirm('Delete this artwork permanently?')) return;
    await api.delete(`/artworks/${id}`);
    loadDashboardData();
  };

  const updateCommissionStatus = async (id, status) => {
    await api.patch(`/commissions/${id}/status`, { status });
    loadDashboardData();
  };

  const updateOrderStatus = async (id, orderStatus) => {
    await api.patch(`/orders/${id}/status`, { orderStatus });
    loadDashboardData();
  };

  if (authLoading) {
    return <div className="py-28 text-center text-sm">Loading studio session...</div>;
  }

  if (!user || user.role !== 'admin') {
    return (
      <main className="min-h-[80vh] flex items-center justify-center px-4 py-16">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md p-8 rounded-3xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15 shadow-gallery dark:shadow-gallery-dark space-y-5"
        >
          <div className="text-center space-y-2">
            <div className="w-11 h-11 rounded-full bg-accent-red/15 text-accent-red flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="font-serif text-3xl font-semibold">Artist Studio Login</h1>
            <p className="text-xs text-muted-light dark:text-muted-dark">
              Sign in to manage gallery works, custom orders, and collector purchases.
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-accent-red/15 text-accent-red text-xs">
              {authError}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium mb-1">Username or Studio Email</label>
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="cosmic_admin"
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
            />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-accent-red text-white text-xs font-semibold hover:bg-accent-crimson transition-colors"
          >
            Enter Studio Dashboard
          </button>

          <p className="text-[11px] text-center text-muted-light dark:text-muted-dark">
            Admin Username: <code>cosmic_admin</code>
          </p>
        </form>
      </main>
    );
  }

  const totalRevenue =
    orders.reduce((s, o) => s + (o.totalAmount || 0), 0) +
    commissions
      .filter((c) => c.status !== 'Pending')
      .reduce((s, c) => s + (c.estimatedPrice || 0), 0);
  const activeCommissions = commissions.filter((c) => c.status !== 'Shipped').length;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-accent-red font-semibold">
            Artist Workspace
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
            Welcome back, {user.name}
          </h1>
        </div>
        <button
          onClick={logout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-ink-light/15 dark:border-ink-dark/15 text-xs font-medium hover:border-accent-red"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </button>
      </div>

      {/* Overview Stats */}
      <div className="grid sm:grid-cols-3 gap-5">
        <div className="p-6 rounded-2xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15">
          <IndianRupee className="w-5 h-5 text-accent-red mb-2" />
          <p className="text-xs text-muted-light dark:text-muted-dark">Total Studio Revenue</p>
          <p className="font-serif text-3xl font-bold mt-1">
            ₹{Number(totalRevenue).toLocaleString('en-IN')}
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15">
          <Brush className="w-5 h-5 text-accent-red mb-2" />
          <p className="text-xs text-muted-light dark:text-muted-dark">Active Custom Orders</p>
          <p className="font-serif text-3xl font-bold mt-1">{activeCommissions}</p>
        </div>
        <div className="p-6 rounded-2xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15">
          <ImageIcon className="w-5 h-5 text-accent-red mb-2" />
          <p className="text-xs text-muted-light dark:text-muted-dark">Artworks Listed</p>
          <p className="font-serif text-3xl font-bold mt-1">{artworks.length}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink-light/10 dark:border-ink-dark/15 pb-4">
        <div className="flex gap-2">
          {['artworks', 'commissions', 'orders'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-full text-xs font-medium capitalize transition-colors ${
                tab === t
                  ? 'bg-ink-light text-canvas-light dark:bg-ink-dark dark:text-canvas-dark'
                  : 'border border-ink-light/15 dark:border-ink-dark/15'
              }`}
            >
              {t === 'commissions' ? 'custom orders' : t} ({t === 'artworks' ? artworks.length : t === 'commissions' ? commissions.length : orders.length})
            </button>
          ))}
        </div>

        {tab === 'artworks' && (
          <button
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-accent-red text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            {showAddForm ? 'Cancel' : 'Add Artwork'}
          </button>
        )}
      </div>

      {/* Add Artwork Form */}
      {tab === 'artworks' && showAddForm && (
        <form
          onSubmit={handleAddArtwork}
          className="p-6 rounded-3xl bg-surface-light dark:bg-surface-dark border border-accent-red/30 grid sm:grid-cols-2 gap-4"
        >
          <input
            required
            placeholder="Artwork Title"
            value={newArt.title}
            onChange={(e) => setNewArt({ ...newArt, title: e.target.value })}
            className="px-4 py-2.5 rounded-xl text-sm bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15"
          />
          <input
            required
            type="number"
            placeholder="Price (INR ₹)"
            value={newArt.price}
            onChange={(e) => setNewArt({ ...newArt, price: e.target.value })}
            className="px-4 py-2.5 rounded-xl text-sm bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15"
          />
          <select
            value={newArt.medium}
            onChange={(e) => setNewArt({ ...newArt, medium: e.target.value })}
            className="px-4 py-2.5 rounded-xl text-sm bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15"
          >
            {['Graphite', 'Charcoal', 'Ink', 'Colored Pencil'].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
          <select
            value={newArt.category}
            onChange={(e) => setNewArt({ ...newArt, category: e.target.value })}
            className="px-4 py-2.5 rounded-xl text-sm bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15"
          >
            {['Portrait', 'Architecture', 'Nature', 'Abstract'].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <input
            required
            placeholder="Dimensions (e.g. 29.7 × 42 cm)"
            value={newArt.dimensions}
            onChange={(e) => setNewArt({ ...newArt, dimensions: e.target.value })}
            className="px-4 py-2.5 rounded-xl text-sm bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setArtFile(e.target.files?.[0] || null)}
            className="px-4 py-2 rounded-xl text-xs bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15"
          />
          <textarea
            required
            rows={2}
            placeholder="Story behind the artwork..."
            value={newArt.description}
            onChange={(e) => setNewArt({ ...newArt, description: e.target.value })}
            className="sm:col-span-2 px-4 py-2.5 rounded-xl text-sm bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15"
          />
          <div className="sm:col-span-2 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-accent-red text-white text-xs font-semibold"
            >
              Publish to Catalogue
            </button>
          </div>
        </form>
      )}

      {/* Artworks Table */}
      {tab === 'artworks' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {artworks.map((art) => (
            <div
              key={art._id}
              className="p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15 flex gap-4"
            >
              <img
                src={art.images?.[0]}
                alt={art.title}
                className="w-20 h-24 object-cover rounded-xl shrink-0"
              />
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg font-semibold truncate">{art.title}</h3>
                  <p className="text-xs text-muted-light dark:text-muted-dark">
                    {art.medium} · ₹{Number(art.price).toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => toggleSold(art)}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium inline-flex items-center gap-1 ${
                      art.inStock
                        ? 'bg-emerald-500/15 text-emerald-600'
                        : 'bg-zinc-500/20 text-muted-light'
                    }`}
                  >
                    <CheckCircle className="w-3 h-3" />
                    {art.inStock ? 'In Stock (Mark Sold)' : 'Sold (Restock)'}
                  </button>
                  <button
                    onClick={() => deleteArtwork(art._id)}
                    className="p-1.5 text-muted-light hover:text-accent-red ml-auto"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Commissions List */}
      {tab === 'commissions' && (
        <div className="space-y-4">
          {commissions.map((com) => (
            <div
              key={com._id}
              className="p-5 rounded-2xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={com.referenceImageUrl}
                  alt={com.clientName}
                  className="w-16 h-16 rounded-xl object-cover border border-ink-light/10"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-xl font-semibold">{com.clientName}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-accent-red/15 text-accent-red font-medium">
                      {com.trackingCode}
                    </span>
                  </div>
                  <p className="text-xs text-muted-light dark:text-muted-dark">
                    {com.style} · {com.size} · {com.subjectCount} subject(s) · {com.framingOption} ·{' '}
                    <strong>₹{Number(com.estimatedPrice).toLocaleString('en-IN')}</strong>
                  </p>
                  {com.notes && (
                    <p className="text-xs italic text-muted-light dark:text-muted-dark mt-1">
                      “{com.notes}”
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={com.referenceImageUrl}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-ink-light/15 dark:border-ink-dark/15 text-xs font-medium hover:border-accent-red"
                >
                  <Download className="w-3.5 h-3.5" />
                  Reference
                </a>
                <select
                  value={com.status}
                  onChange={(e) => updateCommissionStatus(com._id, e.target.value)}
                  className="px-3.5 py-2 rounded-full text-xs font-medium bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15"
                >
                  {COMMISSION_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Orders List */}
      {tab === 'orders' && (
        <div className="space-y-4">
          {orders.map((ord) => (
            <div
              key={ord._id}
              className="p-5 rounded-2xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-serif text-xl font-semibold">{ord.orderNumber}</span>
                  <span className="text-xs text-muted-light dark:text-muted-dark">
                    — {ord.customerInfo?.name} ({ord.customerInfo?.email})
                  </span>
                </div>
                <p className="text-xs text-muted-light dark:text-muted-dark mt-1">
                  {ord.items?.map((i) => `${i.title} ×${i.quantity}`).join(', ')} ·{' '}
                  <strong>₹{Number(ord.totalAmount).toLocaleString('en-IN')}</strong>
                </p>
              </div>
              <select
                value={ord.orderStatus}
                onChange={(e) => updateOrderStatus(ord._id, e.target.value)}
                className="px-3.5 py-2 rounded-full text-xs font-medium bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15"
              >
                {ORDER_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
