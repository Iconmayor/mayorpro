import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { portfolioSites } from '@/data/portfolio';
import { featuredTitles, heroTicker } from '@/data/agency';

const SLIDE_MS = 5500;

const Hero: React.FC = () => {
  const reduced = useReducedMotion();
  const slides = useMemo(
    () =>
      featuredTitles
        .map((t) => portfolioSites.find((s) => s.title === t))
        .filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [],
  );
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced || slides.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => window.clearInterval(id);
  }, [reduced, slides.length]);

  const current = slides[index];

  return (
    <section className="relative grain min-h-[100svh] overflow-hidden bg-[#0b0b0b] text-white flex flex-col">
      {/* Cycling project screenshots */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          {current && (
            <motion.img
              key={current.title}
              src={current.image}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-center"
              style={{ filter: 'blur(6px) brightness(0.72) saturate(1)' }}
              initial={reduced ? false : { opacity: 0, scale: 1.2 }}
              animate={{ opacity: 1, scale: 1.1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 1.6, ease: 'easeOut' }}
            />
          )}
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-black/90" />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 50% 55%, rgba(212,175,55,0.12), transparent 62%)' }}
        />
      </div>

      {/* Wordmark */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 pt-28">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="eyebrow text-[#D4AF37] mb-5 md:mb-7"
        >
          Web design · WordPress · SEO · Lead generation
        </motion.p>
        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.21, 1, 0.36, 1] }}
          className="display-xl"
        >
          Able Digital
        </motion.h1>
        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-6 md:mt-8 max-w-xl text-sm md:text-base leading-relaxed text-white/75"
        >
          A web design and digital growth studio helping service businesses get found, generate enquiries and book more
          jobs.
        </motion.p>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 no-underline rounded-full bg-[#D4AF37] px-7 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:-translate-y-0.5"
          >
            Get a free audit <ArrowUpRight size={16} />
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 no-underline rounded-full border border-white/35 px-7 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white/10"
          >
            View our work
          </Link>
        </motion.div>
      </div>

      {/* Bottom bar: featured project caption + slide counter */}
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12 pb-8 md:pb-10">
        <div className="flex items-end justify-between gap-6 border-t border-white/15 pt-5">
          {current && (
            <div className="min-w-0">
              <p className="eyebrow text-white/50 mb-1">Featured project</p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.title}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="font-display text-lg md:text-2xl uppercase tracking-tight truncate">{current.title}</p>
                  <p className="text-xs text-white/55 mt-0.5">{current.category}</p>
                  <a
                    href={current.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline mt-2 inline-flex items-center gap-1 no-underline text-xs uppercase tracking-[0.18em] text-[#D4AF37]"
                  >
                    View project <ArrowUpRight size={13} />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          <div className="hidden sm:flex items-center gap-6 shrink-0">
            <div className="flex items-center gap-2" role="tablist" aria-label="Featured projects">
              {slides.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${s.title}`}
                  aria-selected={i === index}
                  role="tab"
                  className={`h-[3px] rounded-full transition-all duration-500 ${
                    i === index ? 'w-10 bg-[#D4AF37]' : 'w-5 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
            <span className="font-display text-sm tabular-nums text-white/60">
              {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
            <a href="#intro" aria-label="Scroll down" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white">
              <ArrowDown size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Service ticker */}
      <div className="relative z-10 marquee overflow-hidden border-t border-white/10 bg-black/50 backdrop-blur-sm py-3.5" aria-hidden="true">
        <div className="marquee-track flex items-center gap-10 pr-10">
          {[...heroTicker, ...heroTicker, ...heroTicker, ...heroTicker].map((t, i) => (
            <span key={i} className="flex items-center gap-10 text-[0.72rem] uppercase tracking-[0.22em] text-white/60 whitespace-nowrap">
              {t}
              <span className="h-1 w-1 rounded-full bg-[#D4AF37]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
