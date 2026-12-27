import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Pencil,
  Upload,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Users,
  Frame,
} from 'lucide-react';
import api from '../api/axios';

const STYLES = [
  {
    name: 'Realistic Graphite',
    base: 9500,
    desc: 'Fine tonal gradients (2H–8B) with lifelike skin, fabric, and light detail.',
  },
  {
    name: 'Expressive Charcoal',
    base: 11500,
    desc: 'Rich velvety blacks, bold contrast, and dramatic atmospheric texture.',
  },
  {
    name: 'Fine Line Ink',
    base: 8800,
    desc: 'Archival pigment ink with crisp architectural cross-hatching & stippling.',
  },
];

const SIZES = [
  { name: 'A4', dims: '21 × 29.7 cm', mult: 1.0, days: 7 },
  { name: 'A3', dims: '29.7 × 42 cm', mult: 1.45, days: 10 },
  { name: 'A2', dims: '42 × 59.4 cm', mult: 2.0, days: 14 },
  { name: 'Custom', dims: 'Up to 70 × 100 cm', mult: 2.35, days: 18 },
];

const FRAMING = [
  { name: 'Unframed rolled', price: 0, desc: 'Acid-free tissue & museum tube' },
  { name: 'Classic black frame', price: 3200, desc: 'Matte ash wood + UV museum glass' },
  { name: 'Gallery oak frame', price: 4800, desc: 'Solid teakwood finish + archival mount' },
];

export default function CommissionBuilder() {
  const [step, setStep] = useState(1);
  const [style, setStyle] = useState('Realistic Graphite');
  const [size, setSize] = useState('A3');
  const [subjectCount, setSubjectCount] = useState(1);
  const [framingOption, setFramingOption] = useState('Unframed rolled');
  const [notes, setNotes] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(null);

  const estimate = useMemo(() => {
    const s = STYLES.find((x) => x.name === style) || STYLES[0];
    const sz = SIZES.find((x) => x.name === size) || SIZES[1];
    const fr = FRAMING.find((x) => x.name === framingOption) || FRAMING[0];
    const extraSubjects = (Math.max(1, subjectCount) - 1) * 3000;
    const price = Math.round(s.base * sz.mult + extraSubjects + fr.price);
    const turnaround = sz.days + (Math.max(1, subjectCount) - 1) * 2 + (fr.price > 0 ? 3 : 0);
    return { price, turnaround };
  }, [style, size, subjectCount, framingOption]);

  const handleFileChange = (e) => {
    const chosen = e.target.files?.[0];
    if (!chosen) return;
    setFile(chosen);
    setPreviewUrl(URL.createObjectURL(chosen));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!file) {
      setError('Kindly upload a reference photograph in Step 3 before submitting.');
      setStep(3);
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('style', style);
      formData.append('size', size);
      formData.append('subjectCount', String(subjectCount));
      formData.append('framingOption', framingOption);
      formData.append('notes', notes);
      formData.append('clientName', clientName);
      formData.append('clientEmail', clientEmail);
      formData.append('referenceImage', file);

      const res = await api.post('/commissions', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSubmitted(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to submit commission. Kindly verify your details.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetBuilder = () => {
    setSubmitted(null);
    setStep(1);
    setFile(null);
    setPreviewUrl('');
    setNotes('');
    setClientName('');
    setClientEmail('');
    setError('');
  };

  return (
    <section
      id="commissions"
      className="py-20 lg:py-28 bg-surface-light dark:bg-surface-dark/60 border-y border-ink-light/10 dark:border-ink-dark/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mb-12"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-accent-red font-semibold">
            Bespoke Atelier Service
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold mt-2">
            Commission a Customised Sketch
          </h2>
          <p className="text-muted-light dark:text-muted-dark mt-2 text-sm sm:text-base">
            Turn a cherished photograph into an heirloom hand-drawn sketch. Customise
            your medium, paper size, and framing below for an instant studio estimate.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto p-8 sm:p-10 rounded-3xl bg-canvas-light dark:bg-surface-dark border border-accent-red/40 text-center space-y-5 shadow-gallery dark:shadow-gallery-dark"
          >
            <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
            <h3 className="font-serif text-3xl font-semibold">Commission Request Received</h3>
            <p className="text-sm text-muted-light dark:text-muted-dark">
              Thank you, <span className="font-semibold text-ink-light dark:text-ink-dark">{submitted.clientName}</span>.
              Elena will review your reference photograph and share a composition proof within 48 hours.
            </p>
            <div className="inline-block px-6 py-3 rounded-2xl bg-surface-light dark:bg-canvas-dark border border-ink-light/10 dark:border-ink-dark/15">
              <p className="text-[11px] uppercase tracking-widest text-muted-light dark:text-muted-dark">
                Commission Tracking Code
              </p>
              <p className="font-serif text-2xl font-bold text-accent-red mt-0.5">
                {submitted.trackingCode}
              </p>
            </div>
            <div className="pt-2">
              <button
                onClick={resetBuilder}
                className="px-6 py-2.5 rounded-full border border-ink-light/20 dark:border-ink-dark/20 text-xs font-medium hover:border-accent-red"
              >
                Start Another Commission
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Multi-Step Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-canvas-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15 shadow-sm space-y-8 overflow-hidden"
            >
              {/* Step Indicator */}
              <div className="flex items-center justify-between border-b border-ink-light/10 dark:border-ink-dark/15 pb-5">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setStep(num)}
                    className={`flex items-center gap-2 text-xs font-medium transition-colors ${
                      step === num
                        ? 'text-ink-light dark:text-ink-dark'
                        : 'text-muted-light dark:text-muted-dark'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${
                        step === num
                          ? 'bg-accent-red text-white'
                          : step > num
                          ? 'bg-ink-light text-canvas-light dark:bg-ink-dark dark:text-canvas-dark'
                          : 'bg-surface-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15'
                      }`}
                    >
                      {num}
                    </span>
                    <span className="hidden sm:inline">
                      {num === 1 && 'Style'}
                      {num === 2 && 'Size & Subjects'}
                      {num === 3 && 'Reference Photo'}
                      {num === 4 && 'Framing & Details'}
                    </span>
                  </button>
                ))}
              </div>

              {error && (
                <div className="p-3.5 rounded-xl bg-accent-red/15 text-accent-red text-xs font-medium">
                  {error}
                </div>
              )}

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <h3 className="font-serif text-2xl font-semibold">1. Choose Your Sketch Style</h3>
                    <div className="grid sm:grid-cols-3 gap-4">
                      {STYLES.map((item) => (
                        <button
                          type="button"
                          key={item.name}
                          onClick={() => setStyle(item.name)}
                          className={`p-5 rounded-2xl text-left border transition-all ${
                            style === item.name
                              ? 'border-accent-red bg-accent-red/10 shadow-sm'
                              : 'border-ink-light/10 dark:border-ink-dark/15 hover:border-accent-red/50'
                          }`}
                        >
                          <Pencil className="w-5 h-5 text-accent-red mb-3" />
                          <p className="font-serif text-xl font-semibold">{item.name}</p>
                          <p className="text-xs text-muted-light dark:text-muted-dark mt-1.5 leading-relaxed">
                            {item.desc}
                          </p>
                          <p className="text-xs font-semibold text-accent-red mt-3">
                            From ₹{item.base.toLocaleString('en-IN')}
                          </p>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-serif text-2xl font-semibold mb-4">
                        2. Select Paper Size &amp; Subjects
                      </h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {SIZES.map((sz) => (
                          <button
                            type="button"
                            key={sz.name}
                            onClick={() => setSize(sz.name)}
                            className={`p-4 rounded-2xl text-left border transition-all ${
                              size === sz.name
                                ? 'border-accent-red bg-accent-red/10'
                                : 'border-ink-light/10 dark:border-ink-dark/15 hover:border-accent-red/50'
                            }`}
                          >
                            <p className="font-serif text-xl font-semibold">{sz.name}</p>
                            <p className="text-[11px] text-muted-light dark:text-muted-dark mt-0.5">
                              {sz.dims}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-surface-light dark:bg-canvas-dark border border-ink-light/10 dark:border-ink-dark/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-accent-red" />
                        <div>
                          <p className="text-sm font-medium">Number of Subjects / Faces</p>
                          <p className="text-xs text-muted-light dark:text-muted-dark">
                            +₹3,000 per additional person or pet in the composition
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSubjectCount((c) => Math.max(1, c - 1))}
                          className="w-9 h-9 rounded-full border border-ink-light/20 dark:border-ink-dark/20 font-semibold"
                        >
                          -
                        </button>
                        <span className="font-serif text-xl font-semibold w-6 text-center">
                          {subjectCount}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSubjectCount((c) => Math.min(10, c + 1))}
                          className="w-9 h-9 rounded-full border border-ink-light/20 dark:border-ink-dark/20 font-semibold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <h3 className="font-serif text-2xl font-semibold">
                      3. Upload Reference Photograph
                    </h3>

                    <label className="block border-2 border-dashed border-ink-light/20 dark:border-ink-dark/20 hover:border-accent-red rounded-2xl p-6 text-center cursor-pointer transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      {previewUrl ? (
                        <div className="space-y-3">
                          <img
                            src={previewUrl}
                            alt="Reference preview"
                            className="max-h-56 mx-auto rounded-xl object-contain"
                          />
                          <p className="text-xs text-accent-red font-medium">
                            {file?.name} — Click to replace photograph
                          </p>
                        </div>
                      ) : (
                        <div className="py-6 space-y-2">
                          <Upload className="w-8 h-8 text-accent-red mx-auto" />
                          <p className="text-sm font-medium">
                            Click to upload high-resolution reference photograph
                          </p>
                          <p className="text-xs text-muted-light dark:text-muted-dark">
                            JPEG, PNG or WEBP up to 12MB
                          </p>
                        </div>
                      )}
                    </label>

                    <div>
                      <label className="block text-xs font-medium mb-1.5">
                        Composition Notes &amp; Background Preferences (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Keep the background minimal, soften lighting on the left, combine two photographs..."
                        className="w-full px-4 py-3 rounded-2xl text-sm bg-surface-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
                      />
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-serif text-2xl font-semibold mb-4">
                        4. Framing &amp; Collector Details
                      </h3>
                      <div className="grid sm:grid-cols-3 gap-3">
                        {FRAMING.map((fr) => (
                          <button
                            type="button"
                            key={fr.name}
                            onClick={() => setFramingOption(fr.name)}
                            className={`p-4 rounded-2xl text-left border transition-all ${
                              framingOption === fr.name
                                ? 'border-accent-red bg-accent-red/10'
                                : 'border-ink-light/10 dark:border-ink-dark/15 hover:border-accent-red/50'
                            }`}
                          >
                            <Frame className="w-4 h-4 text-accent-red mb-2" />
                            <p className="text-sm font-semibold">{fr.name}</p>
                            <p className="text-[11px] text-muted-light dark:text-muted-dark mt-0.5">
                              {fr.desc}
                            </p>
                            <p className="text-xs font-medium text-accent-red mt-2">
                              {fr.price === 0
                                ? 'Included'
                                : `+₹${fr.price.toLocaleString('en-IN')}`}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium mb-1">Your Name *</label>
                        <input
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Ananya Iyer"
                          className="w-full px-4 py-2.5 rounded-xl text-sm bg-surface-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">Email Address *</label>
                        <input
                          type="email"
                          required
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="ananya@example.in"
                          className="w-full px-4 py-2.5 rounded-xl text-sm bg-surface-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="pt-4 border-t border-ink-light/10 dark:border-ink-dark/15 flex items-center justify-between">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-ink-light/20 dark:border-ink-dark/20 text-xs font-medium disabled:opacity-40"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Previous
                </button>

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.min(4, s + 1))}
                    className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-ink-light text-canvas-light dark:bg-ink-dark dark:text-canvas-dark text-xs font-medium hover:bg-accent-red dark:hover:bg-accent-red dark:hover:text-white transition-colors"
                  >
                    Continue
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-accent-red text-white text-xs font-semibold hover:bg-accent-crimson disabled:opacity-60"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{submitting ? 'Submitting...' : 'Submit Commission Request'}</span>
                  </button>
                )}
              </div>
            </form>

            {/* Live Estimator Card */}
            <div className="lg:col-span-4 p-6 sm:p-7 rounded-3xl bg-canvas-light dark:bg-surface-dark border border-ink-light/10 dark:border-ink-dark/15 shadow-gallery dark:shadow-gallery-dark space-y-5 lg:sticky lg:top-24">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-accent-red font-semibold">
                  Live Studio Estimate
                </span>
                <Clock className="w-4 h-4 text-accent-red" />
              </div>

              <div>
                <p className="font-serif text-4xl font-bold">
                  ₹{estimate.price.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-muted-light dark:text-muted-dark mt-1">
                  Estimated turnaround:{' '}
                  <span className="font-semibold">{estimate.turnaround} working days</span>
                </p>
              </div>

              <dl className="space-y-2.5 text-xs pt-4 border-t border-ink-light/10 dark:border-ink-dark/15">
                <div className="flex justify-between">
                  <dt className="text-muted-light dark:text-muted-dark">Medium</dt>
                  <dd className="font-medium">{style}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-light dark:text-muted-dark">Paper Size</dt>
                  <dd className="font-medium">{size}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-light dark:text-muted-dark">Subjects</dt>
                  <dd className="font-medium">{subjectCount}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-light dark:text-muted-dark">Framing</dt>
                  <dd className="font-medium">{framingOption}</dd>
                </div>
              </dl>

              <p className="text-[11px] text-muted-light dark:text-muted-dark leading-relaxed pt-2 border-t border-ink-light/10 dark:border-ink-dark/15">
                Includes digital composition preview prior to sketching, archival
                fixative seal, and signed Certificate of Authenticity.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
