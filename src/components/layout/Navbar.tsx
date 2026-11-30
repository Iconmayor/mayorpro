import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Work', path: '/projects' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
        style={{
          background: scrolled || open ? 'rgba(11,11,11,0.82)' : 'transparent',
          backdropFilter: scrolled || open ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
        }}
      >
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12 h-[72px] md:h-[84px] flex items-center justify-between text-white">
          <Link to="/" className="flex items-center gap-3 no-underline text-white" aria-label="Able Digital home">
            <img
              src="/brand/able-digital-logo.webp"
              alt="Able Digital gold AD monogram logo"
              width={44}
              height={44}
              className="h-11 w-11 rounded-lg object-cover"
            />
            <span className="font-display text-[1.05rem] font-medium uppercase tracking-[0.14em]">
              Able<span className="text-[#D4AF37]">Digital</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-10" aria-label="Primary">
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`link-underline no-underline text-[0.8rem] uppercase tracking-[0.18em] font-medium py-1 ${
                    active ? 'text-[#D4AF37]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 no-underline rounded-full border border-white/30 px-5 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-black"
            >
              Let&apos;s talk <ArrowUpRight size={15} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="md:hidden flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#0b0b0b] pt-28 px-6 flex flex-col"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile">
              {[{ label: 'Home', path: '/' }, ...navItems].map((item, i) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.45 }}
                >
                  <Link
                    to={item.path}
                    className={`display-md block no-underline py-3 border-b border-white/10 ${
                      location.pathname === item.path ? 'text-[#D4AF37]' : 'text-white'
                    }`}
                    style={{ fontSize: '2.2rem' }}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto pb-10 text-sm text-white/60">
              <a href="mailto:info@abledigital.site" className="text-white no-underline">
                info@abledigital.site
              </a>
              <p className="mt-2">Serving clients worldwide — remote</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
