import { motion } from 'framer-motion';
import { Award, Layers, HeartHandshake } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-3xl overflow-hidden border border-ink-light/15 dark:border-ink-dark/15 shadow-gallery dark:shadow-gallery-dark">
            <img
              src="/images/artist-studio.jpg"
              alt="Elena Themistos sketching in her studio"
              className="w-full aspect-[4/5] object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-7 space-y-6"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-accent-red font-semibold">
            The Artist &amp; Studio
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
            Elena Themistos — Slowing time down, one pencil stroke at a time.
          </h2>
          <p className="text-muted-light dark:text-muted-dark leading-relaxed">
            Trained in classical academic drawing, Elena founded Themistos Atelier
            to honour the quiet permanence of hand-drawn work across India and Europe.
            Each artwork is built patiently over 30 to 60 hours using acid-free 300gsm
            Arches cotton rag, German Lumograph graphite, and natural willow charcoal.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15">
              <Layers className="w-5 h-5 text-accent-red mb-2" />
              <p className="font-serif text-lg font-semibold">Archival Materials</p>
              <p className="text-xs text-muted-light dark:text-muted-dark mt-1">
                100% cotton rag &amp; lightfast pigments built to endure generations.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15">
              <HeartHandshake className="w-5 h-5 text-accent-red mb-2" />
              <p className="font-serif text-lg font-semibold">500+ Collectors</p>
              <p className="text-xs text-muted-light dark:text-muted-dark mt-1">
                Private residences, heritage hotels, and galleries across India &amp; abroad.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15">
              <Award className="w-5 h-5 text-accent-red mb-2" />
              <p className="font-serif text-lg font-semibold">12 Years Practice</p>
              <p className="text-xs text-muted-light dark:text-muted-dark mt-1">
                Recognised at Mumbai, Bengaluru, Athens, and London showcases.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
