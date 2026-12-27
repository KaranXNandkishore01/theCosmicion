import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'How long does delivery take and how are drawings protected?',
    a: 'Ready-to-ship originals and prints dispatch within 3 working days via insured BlueDart / DHL Express (2–5 days across India, 5–8 days globally). Unframed works ship in acid-free glassine inside double-walled museum tubes; framed works ship in custom foam-lined crates.',
  },
  {
    q: 'What is your revision policy on custom commissions?',
    a: 'You receive a digital composition mockup before sketching begins and a high-resolution final scan before sealing. Up to two rounds of tonal or detail refinements are included at no additional charge.',
  },
  {
    q: 'How should I care for a graphite or charcoal sketch?',
    a: 'Every finished piece is treated with archival UV-resistant fixative. We recommend framing behind UV-filtering museum glass and hanging away from direct afternoon sunlight or monsoon humidity.',
  },
  {
    q: 'Can you combine multiple photographs into one portrait?',
    a: 'Yes! Simply upload your primary reference photograph in Step 3 and mention in the notes that you would like to combine subjects. Elena will harmonise lighting and proportions in the composition proof.',
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-16 lg:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <span className="text-xs uppercase tracking-[0.25em] text-accent-red font-semibold">
          Collector Care &amp; Policies
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-2">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className="rounded-2xl border border-ink-light/10 dark:border-ink-dark/15 bg-surface-light dark:bg-surface-dark overflow-hidden"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
              >
                <span className="font-serif text-xl font-semibold">{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-accent-red transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-sm text-muted-light dark:text-muted-dark leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
