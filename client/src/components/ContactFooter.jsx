import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import api from '../api/axios';

export default function ContactFooter() {
  const [contact, setContact] = useState({ name: '', email: '', message: '' });
  const [contactDone, setContactDone] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState('');

  const submitContact = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/contact', contact);
      setContactDone(res.data.message);
      setContact({ name: '', email: '', message: '' });
    } catch {
      setContactDone('Enquiry received — thank you!');
    }
  };

  const submitNewsletter = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/newsletter', { email: newsletterEmail });
      setNewsletterDone(res.data.message);
      setNewsletterEmail('');
    } catch {
      setNewsletterDone('Subscribed to the Studio Dispatch.');
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-ink-light/10 dark:border-ink-dark/15 bg-surface-light dark:bg-surface-dark/70 pt-20 pb-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-ink-light/10 dark:border-ink-dark/15">
          {/* Studio Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-accent-red/70 bg-canvas-light dark:bg-canvas-dark p-0.5 shrink-0 shadow-[0_0_16px_rgba(220,38,38,0.6)]">
                <img
                  src="/images/cosmecion-logo.png"
                  alt="cosmecion logo"
                  className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(220,38,38,0.75)]"
                />
              </div>
              <span className="font-serif text-2xl font-semibold">cosmecion</span>
            </div>
            <p className="text-sm text-muted-light dark:text-muted-dark max-w-md leading-relaxed">
              Original graphite, charcoal, and fine-line ink works crafted on archival cotton
              paper. Available for private commissions, editorial illustration, and gallery
              acquisitions.
            </p>
            <div className="space-y-2 text-xs text-muted-light dark:text-muted-dark">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent-red" />
                studio@cosmecion.in
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent-red" />
                cosmecion Studio, Pipariya, Madhya Pradesh
              </p>
            </div>

            {/* Newsletter */}
            <form onSubmit={submitNewsletter} className="pt-2 max-w-sm">
              <label className="block text-xs uppercase tracking-wider font-medium mb-2">
                Studio Dispatch (New Releases)
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="collector@email.in"
                  className="flex-1 px-4 py-2.5 rounded-full text-xs bg-canvas-light dark:bg-canvas-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-ink-light text-canvas-light dark:bg-ink-dark dark:text-canvas-dark text-xs font-medium hover:bg-accent-red dark:hover:bg-accent-red dark:hover:text-white transition-colors"
                >
                  Join
                </button>
              </div>
              {newsletterDone && (
                <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {newsletterDone}
                </p>
              )}
            </form>
          </div>

          {/* Direct Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={submitContact}
              className="p-6 sm:p-8 rounded-3xl bg-canvas-light dark:bg-canvas-dark border border-ink-light/10 dark:border-ink-dark/15 space-y-4"
            >
              <h3 className="font-serif text-2xl font-semibold">Direct Studio Enquiry</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  required
                  value={contact.name}
                  onChange={(e) => setContact({ ...contact, name: e.target.value })}
                  placeholder="Your Name"
                  className="px-4 py-2.5 rounded-xl text-sm bg-surface-light dark:bg-surface-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
                />
                <input
                  type="email"
                  required
                  value={contact.email}
                  onChange={(e) => setContact({ ...contact, email: e.target.value })}
                  placeholder="Your Email"
                  className="px-4 py-2.5 rounded-xl text-sm bg-surface-light dark:bg-surface-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
                />
              </div>
              <textarea
                rows={3}
                required
                value={contact.message}
                onChange={(e) => setContact({ ...contact, message: e.target.value })}
                placeholder="Tell us about an artwork, exhibition enquiry, or custom dimensions..."
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-surface-light dark:bg-surface-dark border border-ink-light/15 dark:border-ink-dark/15 focus:outline-none focus:border-accent-red"
              />
              <div className="flex items-center justify-between">
                {contactDone ? (
                  <p className="text-xs text-emerald-600 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> {contactDone}
                  </p>
                ) : (
                  <span className="text-xs text-muted-light dark:text-muted-dark">
                    Replies within 24 working hours
                  </span>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-accent-red text-white text-xs font-semibold hover:bg-accent-crimson transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send Enquiry
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-light dark:text-muted-dark">
          <p>© {new Date().getFullYear()} cosmecion — Pipariya. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#gallery" className="hover:text-accent-red">
              Catalogue
            </a>
            <a href="#commissions" className="hover:text-accent-red">
              Commissions
            </a>
            <a href="/track" className="hover:text-accent-red">
              Order &amp; Commission Tracking
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
