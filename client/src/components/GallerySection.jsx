import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, ShoppingBag, Sparkles, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';

const MEDIUMS = ['All', 'Graphite', 'Charcoal', 'Ink', 'Colored Pencil'];
const CATEGORIES = ['All', 'Portrait', 'Architecture', 'Nature', 'Abstract'];
const AVAILABILITIES = ['All', 'Original', 'Print', 'Sold'];

export default function GallerySection({ artworks, loading, onSelectArtwork }) {
  const { addToCart } = useCart();
  const [medium, setMedium] = useState('All');
  const [category, setCategory] = useState('All');
  const [availability, setAvailability] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return artworks.filter((art) => {
      if (medium !== 'All' && art.medium !== medium) return false;
      if (category !== 'All' && art.category !== category) return false;
      if (availability === 'Original' && (!art.isOriginal || !art.inStock)) return false;
      if (availability === 'Print' && (art.isOriginal || !art.inStock)) return false;
      if (availability === 'Sold' && art.inStock) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (
          !art.title.toLowerCase().includes(q) &&
          !art.description.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [artworks, medium, category, availability, search]);

  return (
    <section id="gallery" className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
      >
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-accent-red font-semibold">
            Curated Catalogue
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold mt-2">
            The Sketch Gallery &amp; Shop
          </h2>
          <p className="text-muted-light dark:text-muted-dark mt-2 max-w-xl text-sm sm:text-base">
            Explore available original drawings and archival giclée editions. Click any
            artwork to inspect fine pencil grain, dimensions, and framing previews.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-light dark:text-muted-dark" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search catalogue..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full text-sm bg-surface-light dark:bg-surface-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
          />
        </div>
      </motion.div>

      {/* Filters */}
      <div className="space-y-4 mb-12 p-5 rounded-2xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-muted-light dark:text-muted-dark w-24">
            Medium
          </span>
          {MEDIUMS.map((m) => (
            <button
              key={m}
              onClick={() => setMedium(m)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                medium === m
                  ? 'bg-ink-light text-canvas-light dark:bg-ink-dark dark:text-canvas-dark'
                  : 'bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 hover:border-accent-red'
              }`}
            >
              {m === 'Colored Pencil' ? 'Coloured Pencil' : m}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-muted-light dark:text-muted-dark w-24">
            Subject
          </span>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                category === c
                  ? 'bg-accent-red text-white'
                  : 'bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 hover:border-accent-red'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-muted-light dark:text-muted-dark w-24">
            Edition
          </span>
          {AVAILABILITIES.map((a) => (
            <button
              key={a}
              onClick={() => setAvailability(a)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                availability === a
                  ? 'bg-ink-light text-white dark:bg-accent-crimson dark:text-white'
                  : 'bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 hover:border-accent-red'
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="rounded-2xl bg-surface-light dark:bg-surface-dark animate-pulse h-96"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 rounded-2xl border border-dashed border-ink-light/20 dark:border-ink-dark/20">
          <Sparkles className="w-8 h-8 text-accent-red mx-auto mb-3" />
          <p className="font-serif text-2xl">No sketches match your selected filters</p>
          <button
            onClick={() => {
              setMedium('All');
              setCategory('All');
              setAvailability('All');
              setSearch('');
            }}
            className="mt-4 px-5 py-2 rounded-full border border-accent-red text-xs font-medium hover:bg-accent-red hover:text-white transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          {filtered.map((art, idx) => (
            <motion.article
              key={art._id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24, y: 16 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
              className="break-inside-avoid group rounded-2xl overflow-hidden bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15 hover:border-accent-red/70 hover:-translate-y-1.5 transition-all duration-300 shadow-sm hover:shadow-[0_24px_55px_-18px_rgba(9,9,11,0.22)] dark:hover:shadow-[0_24px_55px_-18px_rgba(220,38,38,0.2)]"
            >
              <div
                onClick={() => onSelectArtwork(art)}
                className="relative overflow-hidden cursor-pointer bg-canvas-light dark:bg-zinc-900 p-2.5 pb-0"
              >
                <div className="overflow-hidden rounded-xl border border-ink-light/10 dark:border-white/10 relative">
                  <img
                    src={art.images?.[0]}
                    alt={art.title}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Status Badge */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-medium backdrop-blur-md shadow-sm ${
                        !art.inStock
                          ? 'bg-zinc-900/90 text-zinc-200'
                          : art.isOriginal
                          ? 'bg-canvas-light/95 text-ink-light dark:bg-surface-dark/95 dark:text-ink-dark'
                          : 'bg-accent-red text-white'
                      }`}
                    >
                      {!art.inStock ? 'Sold' : art.isOriginal ? '1/1 Original' : 'Archival Print'}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-canvas-light/95 text-ink-light text-xs font-medium shadow-lg">
                      <Eye className="w-3.5 h-3.5 text-accent-red" />
                      Inspect Detail
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-accent-red font-semibold">
                      {art.medium === 'Colored Pencil' ? 'Coloured Pencil' : art.medium} · {art.category}
                    </p>
                    <h3
                      onClick={() => onSelectArtwork(art)}
                      className="font-serif text-xl font-semibold mt-1 cursor-pointer hover:text-accent-red transition-colors"
                    >
                      {art.title}
                    </h3>
                  </div>
                  <p className="font-serif text-lg font-bold shrink-0">
                    ₹{Number(art.price).toLocaleString('en-IN')}
                  </p>
                </div>

                <p className="text-xs text-muted-light dark:text-muted-dark mt-2 line-clamp-2">
                  {art.dimensions} — {art.paperType}
                </p>

                <div className="mt-4 pt-4 border-t border-ink-light/10 dark:border-ink-dark/15 flex items-center justify-between">
                  <button
                    onClick={() => onSelectArtwork(art)}
                    className="text-xs font-medium text-muted-light dark:text-muted-dark hover:text-accent-red underline underline-offset-4"
                  >
                    Story &amp; Framing
                  </button>
                  <button
                    disabled={!art.inStock}
                    onClick={() => addToCart(art)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all ${
                      art.inStock
                        ? 'bg-ink-light text-canvas-light dark:bg-ink-dark dark:text-canvas-dark hover:bg-accent-red dark:hover:bg-accent-red dark:hover:text-white'
                        : 'bg-ink-light/10 text-muted-light dark:bg-ink-dark/10 dark:text-muted-dark cursor-not-allowed'
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{art.inStock ? 'Add to Cart' : 'Collected'}</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}
