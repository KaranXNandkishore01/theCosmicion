import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut, ShoppingBag, Maximize2, Frame } from 'lucide-react';
import { useCart } from '../context/CartContext';

const FRAME_STYLES = [
  { id: 'unframed', label: 'Unframed', className: 'p-0 bg-transparent' },
  {
    id: 'black',
    label: 'Matte Jet Black',
    className: 'p-4 sm:p-6 bg-zinc-950 shadow-2xl border-4 border-zinc-800',
  },
  {
    id: 'grey',
    label: 'Slate Charcoal',
    className: 'p-4 sm:p-6 bg-zinc-600 shadow-2xl border-4 border-zinc-500',
  },
];

export default function ArtworkModal({ artwork, onClose }) {
  const { addToCart } = useCart();
  const [zoomed, setZoomed] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const [frame, setFrame] = useState('unframed');

  if (!artwork) return null;

  const activeFrame = FRAME_STYLES.find((f) => f.id === frame) || FRAME_STYLES[0];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl rounded-3xl bg-canvas-light dark:bg-surface-dark border border-ink-light/15 dark:border-ink-dark/15 overflow-hidden shadow-2xl my-8"
        >
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-canvas-light/95 dark:bg-surface-dark/95 border border-ink-light/15 dark:border-ink-dark/15 hover:border-accent-red transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="grid lg:grid-cols-12">
            {/* Artwork Stage */}
            <div className="lg:col-span-7 bg-surface-light dark:bg-canvas-dark p-6 sm:p-10 flex flex-col items-center justify-center relative">
              <div className={`transition-all duration-300 rounded-sm ${activeFrame.className}`}>
                <div
                  className={`relative overflow-hidden bg-white ${
                    frame !== 'unframed' ? 'p-3 sm:p-5 shadow-inner' : ''
                  }`}
                >
                  <img
                    src={artwork.images?.[0]}
                    alt={artwork.title}
                    onClick={() => setZoomed((z) => !z)}
                    className={`max-h-[60vh] w-auto object-contain transition-transform duration-500 cursor-zoom-in ${
                      zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                    }`}
                  />
                </div>
              </div>

              {/* Framing & Zoom Controls */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-light dark:text-muted-dark mr-1">
                  <Frame className="w-3.5 h-3.5 text-accent-red" /> Frame:
                </span>
                {FRAME_STYLES.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFrame(f.id)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      frame === f.id
                        ? 'bg-accent-red text-white'
                        : 'border border-ink-light/20 dark:border-ink-dark/20 hover:border-accent-red'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
                <button
                  onClick={() => setZoomed((z) => !z)}
                  className="p-2 rounded-full border border-ink-light/20 dark:border-ink-dark/20 hover:border-accent-red"
                  title="Toggle Zoom"
                >
                  {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => setLightbox(true)}
                  className="p-2 rounded-full border border-ink-light/20 dark:border-ink-dark/20 hover:border-accent-red"
                  title="Full-screen Lightbox"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-[11px] uppercase tracking-wider font-semibold bg-accent-red/15 text-accent-red">
                    {artwork.medium === 'Colored Pencil' ? 'Coloured Pencil' : artwork.medium}
                  </span>
                  <span className="px-3 py-1 rounded-full text-[11px] uppercase tracking-wider font-medium border border-ink-light/15 dark:border-ink-dark/15">
                    {artwork.category}
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
                  {artwork.title}
                </h2>

                <p className="font-serif text-2xl font-bold text-accent-red">
                  ₹{Number(artwork.price).toLocaleString('en-IN')}{' '}
                  <span className="text-xs font-sans font-normal text-muted-light dark:text-muted-dark">
                    ({artwork.isOriginal ? 'Signed 1/1 Original' : 'Signed Archival Print'})
                  </span>
                </p>

                <p className="text-sm text-muted-light dark:text-muted-dark leading-relaxed">
                  {artwork.description}
                </p>

                <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-ink-light/10 dark:border-ink-dark/15 text-xs">
                  <div>
                    <dt className="text-muted-light dark:text-muted-dark uppercase tracking-wider">
                      Dimensions
                    </dt>
                    <dd className="font-medium mt-1">{artwork.dimensions}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-light dark:text-muted-dark uppercase tracking-wider">
                      Paper Stock
                    </dt>
                    <dd className="font-medium mt-1">{artwork.paperType}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-light dark:text-muted-dark uppercase tracking-wider">
                      Availability
                    </dt>
                    <dd className="font-medium mt-1">
                      {artwork.inStock ? 'Available for Immediate Dispatch' : 'Collected (Sold)'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-light dark:text-muted-dark uppercase tracking-wider">
                      Provenance
                    </dt>
                    <dd className="font-medium mt-1">Certificate of Authenticity</dd>
                  </div>
                </dl>
              </div>

              <div className="pt-4 border-t border-ink-light/10 dark:border-ink-dark/15 space-y-3">
                <button
                  disabled={!artwork.inStock}
                  onClick={() => {
                    addToCart(artwork);
                    onClose();
                  }}
                  className={`w-full py-3.5 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 transition-all ${
                    artwork.inStock
                      ? 'bg-accent-red text-white hover:bg-accent-crimson'
                      : 'bg-ink-light/10 text-muted-light cursor-not-allowed'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{artwork.inStock ? 'Add to Collector Cart' : 'Piece Already Collected'}</span>
                </button>
                <p className="text-[11px] text-center text-muted-light dark:text-muted-dark">
                  Insured pan-India &amp; international courier dispatch within 3 working days.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Fullscreen Lightbox */}
        {lightbox && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(false);
            }}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button
              onClick={() => setLightbox(false)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-accent-red"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={artwork.images?.[0]}
              alt={artwork.title}
              className="max-w-[95vw] max-h-[92vh] object-contain"
            />
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
