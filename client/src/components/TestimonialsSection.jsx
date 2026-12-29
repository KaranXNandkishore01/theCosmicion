import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Aarav Mehta',
    location: 'Mumbai, Maharashtra',
    piece: 'Customised A3 Graphite Portrait',
    quote:
      'When we unboxed the matte-black framed portrait of my late grandfather, the entire family fell silent. The way Palak captured the light in his eyes feels truly alive.',
  },
  {
    name: 'Ananya Iyer',
    location: 'Bengaluru, Karnataka',
    piece: 'Maheshwar Ghat Archway Original',
    quote:
      'The charcoal depth on heavy Arches cotton paper is extraordinary in person. Arrived flat-packed in museum-grade condition within four days.',
  },
  {
    name: 'Rohan Kulkarni',
    location: 'Pune, Maharashtra',
    piece: 'Fine Line Ink Architectural Study',
    quote:
      'We ordered a custom sketch of our ancestral wada before renovating it. The composition approval step made the whole experience effortless and personal.',
  },
];

const EXHIBITIONS = [
  '2025 · Kala Ghoda Art Walk — Mumbai',
  '2024 · India Art Fair Preview — New Delhi',
  '2023 · Featured Atelier — Architectural Digest India',
  '2022 · Contemporary Drawing Showcase — Bengaluru',
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      {/* Collector Stories */}
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-accent-red font-semibold">
              Collector Stories
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold mt-2">
              Words from Private Collections
            </h2>
          </div>
          <p className="text-xs text-muted-light dark:text-muted-dark">
            4.98 / 5.00 average collector rating across 180+ custom orders
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, x: idx === 0 ? -24 : idx === 2 ? 24 : 0, y: 16 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-7 rounded-3xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15 hover:border-accent-red/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-5 shadow-sm"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-accent-red">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-accent-red/40" />
                </div>
                <p className="text-sm leading-relaxed text-ink-light/90 dark:text-ink-dark/90">
                  “{t.quote}”
                </p>
              </div>
              <div className="pt-4 border-t border-ink-light/10 dark:border-ink-dark/15">
                <p className="font-serif text-lg font-semibold">{t.name}</p>
                <p className="text-[11px] text-muted-light dark:text-muted-dark">
                  {t.location} · {t.piece}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Sliding Exhibitions & Press Strip */}
      <div className="p-6 rounded-3xl border border-ink-light/10 dark:border-ink-dark/15 bg-surface-light dark:bg-surface-dark overflow-hidden">
        <p className="text-xs uppercase tracking-[0.25em] text-accent-red font-semibold text-center mb-5">
          Selected Exhibitions &amp; Press
        </p>
        <div className="animate-marquee flex items-center gap-6">
          {[...EXHIBITIONS, ...EXHIBITIONS].map((item, idx) => (
            <div
              key={idx}
              className="py-3 px-6 rounded-full bg-canvas-light dark:bg-canvas-dark border border-ink-light/10 dark:border-ink-dark/15 text-xs font-medium whitespace-nowrap"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
