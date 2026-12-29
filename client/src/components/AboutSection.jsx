import { motion } from 'framer-motion';
import { Award, Layers, HeartHandshake } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Owner & Sketch Artist Portrait */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-3xl overflow-hidden border border-ink-light/15 dark:border-ink-dark/15 bg-gradient-to-b from-surface-light to-zinc-200 dark:from-zinc-900 dark:to-black shadow-[0_28px_65px_-20px_rgba(9,9,11,0.28)] dark:shadow-[0_28px_65px_-20px_rgba(220,38,38,0.22)]">
            <div className="p-3 sm:p-4">
              <div className="rounded-2xl overflow-hidden bg-surface-light dark:bg-zinc-950 border border-ink-light/10 dark:border-white/10">
                <img
                  src="/images/palak-prajapati.png"
                  alt="Palak Prajapati — Founder & Sketch Artist at COSMICION"
                  className="w-full aspect-[4/5] object-cover object-top hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <div className="px-6 py-4 bg-canvas-light dark:bg-surface-dark border-t border-ink-light/10 dark:border-ink-dark/15 flex items-center justify-between">
              <div>
                <p className="text-lg font-semibold tracking-tight">Palak Prajapati</p>
                <p className="text-xs uppercase tracking-[0.18em] text-accent-red mt-0.5">
                  Owner &amp; Sketch Artist
                </p>
              </div>
              <span className="text-[11px] px-3 py-1 rounded-full border border-ink-light/15 dark:border-ink-dark/15 text-muted-light dark:text-muted-dark">
                Pipariya, MP
              </span>
            </div>
          </div>
        </motion.div>

        {/* Artist Story & Sketch Art Philosophy */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-7 space-y-6"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-accent-red font-semibold">
            Founder &amp; Sketch Artist
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
            Palak Prajapati — Capturing soul, shadow, and stillness in every pencil stroke.
          </h2>
          <p className="text-muted-light dark:text-muted-dark leading-relaxed">
            As the founder and lead Sketch Artist of COSMICION in Pipariya, Madhya Pradesh,
            Palak Prajapati approaches sketching as an intimate dialogue between light and
            monochrome depth. Working patiently with graded graphite (2H–8B), velvety willow
            charcoal, and archival fine-line ink on 300gsm cotton rag, she transforms fleeting
            photographs and quiet architectural moments into heirloom works of art.
          </p>
          <p className="text-muted-light dark:text-muted-dark leading-relaxed">
            Every custom sketch is built layer by layer over 25 to 50 hours—balancing delicate
            cross-hatching, lifelike tonal gradients, and expressive texture so each piece
            carries emotional permanence for collectors across India and abroad.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15">
              <Layers className="w-5 h-5 text-accent-red mb-2" />
              <p className="font-serif text-lg font-semibold">Archival Materials</p>
              <p className="text-xs text-muted-light dark:text-muted-dark mt-1">
                300gsm cotton rag, German graphite &amp; lightfast charcoal built to last generations.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15">
              <HeartHandshake className="w-5 h-5 text-accent-red mb-2" />
              <p className="font-serif text-lg font-semibold">500+ Collectors</p>
              <p className="text-xs text-muted-light dark:text-muted-dark mt-1">
                Bespoke portraits and original sketches cherished across India &amp; worldwide.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15">
              <Award className="w-5 h-5 text-accent-red mb-2" />
              <p className="font-serif text-lg font-semibold">Hand-Rendered Craft</p>
              <p className="text-xs text-muted-light dark:text-muted-dark mt-1">
                100% hand-sketched originals with digital composition approval prior to shading.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
