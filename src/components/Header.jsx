import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import logo from '../../sa-uniway-logo.jpeg';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Global Reach', path: '/global-reach' },
  { label: 'Contact', path: '/contact' },
];

export default function Header({ onOpenPopup }) {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `relative text-sm font-semibold tracking-wide transition-colors ${
      isActive ? 'text-brand-navy' : 'text-brand-slate hover:text-brand-navy'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-brand-navy/8 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="SA Uniway Study Abroad logo"
            className="h-12 w-auto rounded-lg object-contain sm:h-14"
          />
          <div className="hidden sm:block">
            <p className="font-display text-2xl font-semibold text-brand-navy">SA Uniway</p>
            <p className="text-xs uppercase tracking-[0.32em] text-brand-gold">Study Abroad</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <button type="button" className="btn-primary" onClick={() => onOpenPopup()}>
            Book Free Counselling
          </button>
        </div>

        <button
          type="button"
          className="inline-flex rounded-full border border-brand-navy/10 p-3 text-brand-navy lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-brand-navy/8 bg-white lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={linkClass}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                className="btn-primary text-center"
                onClick={() => {
                  setIsOpen(false);
                  onOpenPopup();
                }}
              >
                Book Free Counselling
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
