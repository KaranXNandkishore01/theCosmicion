import { motion } from 'framer-motion';
import { Upload, PenTool, Sparkles, PackageCheck } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    icon: Upload,
    title: 'Share Your Vision & Photo',
    desc: 'Upload your favourite photograph and choose your preferred medium, paper size, and framing style.',
  },
  {
    num: '02',
    icon: PenTool,
    title: 'Rough Composition Approval',
    desc: 'Within 48 hours, receive a digital tonal layout to approve cropping, lighting, and subject balance.',
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'Detailed Hand-Sketching',
    desc: 'Elena hand-renders your piece on 300gsm cotton paper, sharing progress photographs before sealing.',
  },
  {
    num: '04',
    icon: PackageCheck,
    title: 'Protective Packaging & Dispatch',
    desc: 'Signed, certified, and dispatched across India and worldwide in acid-free glassine sleeves or wooden crates.',
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="py-20 lg:py-28 bg-surface-light dark:bg-surface-dark/60 border-y border-ink-light/10 dark:border-ink-dark/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-accent-red font-semibold">
            How It Works
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold mt-2">
            From Photograph to Heirloom
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="p-6 rounded-3xl bg-canvas-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15 hover:border-accent-red hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-gallery dark:hover:shadow-gallery-dark relative"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-accent-red/15 text-accent-red flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-serif text-3xl font-light text-ink-light/20 dark:text-ink-dark/20">
                    {s.num}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-xs text-muted-light dark:text-muted-dark leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
