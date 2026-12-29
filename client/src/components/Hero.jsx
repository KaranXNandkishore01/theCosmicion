import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const HERO_SLIDES = [
  {
    title: 'Divine Gaze — Radha Krishna',
    price: '₹3,200',
    subtitle: 'Coloured Pencil & Fine Ink',
    caption: 'Signed original colour study capturing serene devotion and intricate traditional adornment.',
    image: '/images/hero-radha-krishna-colour.jpg',
  },
  {
    title: 'Playful Moments — Little Radha Krishna',
    price: '₹2,100',
    subtitle: 'Graphite Pencil on Sketchbook Paper',
    caption: 'Expressive monochrome character sketch rendered with clean linework and soft shading.',
    image: '/images/hero-radha-krishna-sketch.jpg',
  },
  {
    title: 'Bal Gopal — Innocence in Graphite',
    price: '₹2,600',
    subtitle: 'Layered 2B–6B Graphite Study',
    caption: 'Hand-shaded portrait celebrating soulful eyes, curled locks, and delicate peacock-feather detail.',
    image: '/images/hero-bal-krishna.jpg',
  },
  {
    title: 'Shiv–Shakti — Devotion in Crimson & Graphite',
    price: '₹2,900',
    subtitle: 'Graphite & Crimson Accent Study',
    caption: 'Sacred symbolism uniting monochrome pencil shading with a bold vermilion alta accent.',
    image: '/images/hero-shiv-shakti.jpg',
  },
  {
    title: 'Shrinathji — Sacred Ornamentation',
    price: '₹3,500',
    subtitle: 'Fine-Line Graphite & Stippling',
    caption: 'Intricate traditional iconography rendered with meticulous hand-drawn jewellery and floral motifs.',
    image: '/images/hero-shrinathji.jpg',
  },
];

export default function Hero() {
  const [slideIdx, setSlideIdx] = useState(0);
  const { scrollY } = useScroll();
  const imageParallax = useTransform(scrollY, [0, 500], [0, 48]);
  const textParallax = useTransform(scrollY, [0, 500], [0, -24]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[slideIdx];

  return (
    <section className="relative overflow-hidden paper-grain hero-spotlight border-b border-ink-light/10 dark:border-ink-dark/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-20 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Copy */}
          <motion.div
            style={{ y: textParallax }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent-red/40 bg-surface-light dark:bg-surface-dark text-xs font-medium tracking-wide text-accent-red">
              <Sparkles className="w-3.5 h-3.5" />
              <span>COSMICION · PIPARIYA ART STUDIO</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-semibold leading-[1.04] tracking-tight">
              Every line holds a{' '}
              <span className="italic text-accent-red">vivid memory</span> in
              graphite &amp; charcoal.
            </h1>

            <p className="text-base sm:text-lg text-muted-light dark:text-muted-dark max-w-xl leading-relaxed">
              Born in Pipariya, COSMICION crafts museum-grade original sketches, fine-line
              architectural plates, and heirloom customised portraits on 300gsm
              cotton rag — dispatched across India and worldwide.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#gallery"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-accent-red text-white text-sm font-medium hover:bg-accent-crimson transition-all shadow-gallery dark:shadow-gallery-dark"
              >
                <span>Explore Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#commissions"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-ink-light/30 dark:border-ink-dark/30 hover:border-accent-red hover:text-accent-red text-sm font-medium transition-colors"
              >
                <span>Order a Custom Sketch</span>
              </a>
            </div>

            <div className="pt-6 grid grid-cols-3 gap-6 border-t border-ink-light/10 dark:border-ink-dark/15 max-w-md">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold">420+</p>
                <p className="text-xs text-muted-light dark:text-muted-dark mt-0.5">
                  Originals Collected
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold">12 yrs</p>
                <p className="text-xs text-muted-light dark:text-muted-dark mt-0.5">
                  Studio Practice
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold">28</p>
                <p className="text-xs text-muted-light dark:text-muted-dark mt-0.5">
                  Cities &amp; Countries
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Sliding Showcase */}
          <motion.div
            style={{ y: imageParallax }}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-lg">
              <div className="absolute -inset-3 sm:-inset-4 border-2 border-accent-red/50 rounded-2xl pointer-events-none translate-x-3 translate-y-3" />

              <div className="relative rounded-2xl overflow-hidden bg-surface-light dark:bg-surface-dark border border-ink-light/15 dark:border-ink-dark/15 shadow-[0_30px_70px_-20px_rgba(9,9,11,0.3)] dark:shadow-[0_30px_70px_-20px_rgba(220,38,38,0.28)]">
                {/* Museum Matting Frame */}
                <div className="p-3 sm:p-4 bg-canvas-light dark:bg-zinc-900/90">
                  <div className="aspect-[4/5] overflow-hidden relative bg-surface-light dark:bg-canvas-dark rounded-lg border border-ink-light/10 dark:border-white/10">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={current.image}
                        src={current.image}
                        alt={current.title}
                        initial={{ opacity: 0, scale: 1.03, x: 30 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.98, x: -30 }}
                        transition={{ duration: 0.5, ease: 'easeInOut' }}
                        className="w-full h-full object-cover"
                      />
                    </AnimatePresence>

                    {/* Slide Indicators */}
                    <div className="absolute bottom-4 left-4 flex items-center gap-1.5">
                      {HERO_SLIDES.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSlideIdx(idx)}
                          aria-label={`View slide ${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            idx === slideIdx ? 'w-7 bg-accent-red' : 'w-2 bg-white/60 hover:bg-white'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Slide Controls */}
                    <div className="absolute bottom-4 right-4 flex items-center gap-2">
                      <button
                        onClick={() =>
                          setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                        }
                        aria-label="Previous featured artwork"
                        className="p-2 rounded-full bg-ink-light/80 backdrop-blur-md text-white hover:bg-accent-red transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                        aria-label="Next featured artwork"
                        className="p-2 rounded-full bg-ink-light/80 backdrop-blur-md text-white hover:bg-accent-red transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="px-5 py-4 bg-canvas-light dark:bg-surface-dark border-t border-ink-light/10 dark:border-ink-dark/15 space-y-2">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-accent-red font-semibold">
                        Archive No. 0{slideIdx + 1} / 0{HERO_SLIDES.length}
                      </p>
                      <h2 className="font-serif text-xl font-semibold mt-0.5">{current.title}</h2>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-serif text-lg font-bold">{current.price}</p>
                      <p className="text-xs text-muted-light dark:text-muted-dark">
                        {current.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-light dark:text-muted-dark leading-relaxed border-t border-ink-light/10 dark:border-ink-dark/10 pt-2">
                    {current.caption}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Continuous Sliding Ticker Strip */}
      <div className="bg-ink-light text-canvas-light dark:bg-surface-dark border-t border-ink-light/10 dark:border-ink-dark/15 py-3 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 text-xs uppercase tracking-[0.25em] font-medium whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-10">
              <span>Hand-Drawn Graphite &amp; Charcoal</span>
              <span className="text-accent-red">◆</span>
              <span>300gsm Archival Cotton Paper</span>
              <span className="text-accent-red">◆</span>
              <span>Customised Heirloom Portraits</span>
              <span className="text-accent-red">◆</span>
              <span>Insured Pan-India &amp; Global Dispatch</span>
              <span className="text-accent-red">◆</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
