import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Sun, Moon, Menu, X, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Custom Orders', href: '/#commissions' },
  { label: 'Catalogue', href: '/#gallery' },
  { label: 'About', href: '/#about' },
  { label: 'Process', href: '/#process' },
  { label: 'Enquire', href: '/#contact' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { itemCount, setIsOpen } = useCart();
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (location.pathname === '/' && href.startsWith('/#')) {
      const id = href.replace('/#', '');
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ink-light/10 dark:border-ink-dark/15 bg-canvas-light/85 dark:bg-canvas-dark/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0 group">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-accent-red/70 bg-canvas-light dark:bg-canvas-dark p-0.5 shrink-0 shadow-[0_0_16px_rgba(220,38,38,0.6)] group-hover:shadow-[0_0_22px_rgba(220,38,38,0.85)] group-hover:border-accent-red transition-all">
            <img
              src="/images/cosmecion-logo.png"
              alt="cosmecion logo"
              className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(220,38,38,0.75)]"
            />
          </div>
          <div className="flex flex-col justify-center min-w-0">
            <span className="font-serif text-lg sm:text-xl lg:text-2xl font-semibold tracking-tight block leading-none whitespace-nowrap">
              cosmecion
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-muted-light dark:text-muted-dark leading-tight mt-0.5 whitespace-nowrap">
              The Sketch Atelier
            </span>
          </div>
        </Link>

        {/* Desktop & Landscape Tablet Nav */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7 text-xs xl:text-sm font-medium whitespace-nowrap">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-accent-red hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
          <Link
            to="/track"
            className="text-muted-light dark:text-muted-dark hover:text-accent-red transition-colors"
          >
            Track Order
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <Link
            to="/admin"
            title={user?.role === 'admin' ? 'Artist Dashboard' : 'Artist Login'}
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border border-ink-light/15 dark:border-ink-dark/15 hover:border-accent-red transition-colors whitespace-nowrap"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-accent-red" />
            <span>{user?.role === 'admin' ? 'Dashboard' : 'Studio'}</span>
          </Link>

          <button
            onClick={toggleTheme}
            aria-label="Toggle colour theme"
            className="p-2 rounded-full border border-ink-light/15 dark:border-ink-dark/15 hover:border-accent-red transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-accent-red" />
            ) : (
              <Moon className="w-4 h-4 text-ink-light" />
            )}
          </button>

          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open cart drawer"
            className="relative inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full bg-ink-light text-canvas-light dark:bg-ink-dark dark:text-canvas-dark text-xs font-medium hover:bg-accent-red dark:hover:bg-accent-red dark:hover:text-white transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {itemCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold rounded-full bg-accent-red text-white">
                {itemCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-full border border-ink-light/15 dark:border-ink-dark/15"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Sliding Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-ink-light/10 dark:border-ink-dark/10 bg-canvas-light dark:bg-canvas-dark px-6 py-4 space-y-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className="block text-sm font-medium py-1.5 text-ink-light dark:text-ink-dark hover:text-accent-red"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-ink-light/10 dark:border-ink-dark/10 flex items-center gap-4">
              <Link to="/track" onClick={() => setMobileOpen(false)} className="text-sm font-medium">
                Track Order
              </Link>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-accent-red"
              >
                Artist Dashboard
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
