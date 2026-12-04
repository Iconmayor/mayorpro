import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import Laptop3D, { Slide } from './Laptop3D';
import HeroCard, { CardSpec } from './HeroCard';
import { END, REDUCED_T, cueAt, cues, easeOutExpo } from './timeline';

import able from '@/assets/hero/able.webp';
import mhove from '@/assets/hero/mhove.webp';
import laundromat from '@/assets/hero/laundromat.webp';
import imark from '@/assets/hero/imark.webp';
import promxy from '@/assets/hero/promxy.webp';
import empowered from '@/assets/hero/empowered.webp';
import dragon from '@/assets/hero/dragon.webp';
import kingshill from '@/assets/hero/kingshill.webp';

const slides: Slide[] = [
  { src: able, start: 3.4, pan: 2300 },
  { src: mhove, start: 7.2 },
  { src: laundromat, start: 9.6 },
  { src: imark, start: 12 },
  { src: promxy, start: 14.4 },
  { src: empowered, start: 16.8 },
  { src: dragon, start: 19 },
];

const cards: CardSpec[] = [
  { id: 'c1', kind: 'shot', src: mhove, label: 'Marketplace', w: 300, t0: 6.8, t1: 11.5, to: { x: -560, y: -330, z: 260, r: -6 } },
  { id: 'c2', kind: 'shot', src: laundromat, label: 'Laundry & cleaning', w: 300, t0: 7.4, t1: 12, to: { x: 540, y: -450, z: 200, r: 5 }, delay: 0.6 },
  { id: 'c3', kind: 'shot', src: kingshill, label: 'Concept · tree care', w: 280, t0: 8.2, t1: 13.5, to: { x: -650, y: -40, z: 140, r: -4 }, delay: 1.1 },
  { id: 'c4', kind: 'shot', src: promxy, label: 'Real estate', w: 300, t0: 8.8, t1: 13.5, to: { x: 620, y: -110, z: 300, r: 6 }, delay: 0.3 },
  { id: 'c5', kind: 'shot', src: dragon, label: 'Concept · funding', w: 290, t0: 12.9, t1: 18.2, to: { x: -540, y: -430, z: 240, r: -5 } },
  { id: 'c6', kind: 'shot', src: empowered, label: 'Conference', w: 290, t0: 13.4, t1: 18.2, to: { x: 560, y: -400, z: 260, r: 5 }, delay: 0.8 },
  { id: 'c7', kind: 'shot', src: imark, label: 'Technology', w: 290, t0: 14, t1: 18.6, to: { x: -640, y: -80, z: 260, r: -4 }, delay: 0.4 },
  { id: 'g1', kind: 'search', w: 250, t0: 15.6, t1: 21, to: { x: -520, y: -390, z: 280, r: -4 } },
  { id: 'g2', kind: 'map', w: 240, t0: 16, t1: 21, to: { x: 540, y: -400, z: 240, r: 5 }, delay: 0.5 },
  { id: 'g3', kind: 'reviews', w: 220, t0: 16.4, t1: 21, to: { x: -600, y: -90, z: 220, r: -3 }, delay: 0.9 },
  { id: 'g4', kind: 'chat', w: 240, t0: 16.8, t1: 21, to: { x: 600, y: -90, z: 280, r: 4 }, delay: 0.2 },
  { id: 'g5', kind: 'enquiry', w: 240, t0: 17.2, t1: 21, to: { x: -170, y: -590, z: 320, r: -2 }, delay: 0.7 },
  { id: 'g6', kind: 'booking', w: 250, t0: 17.6, t1: 21, to: { x: 190, y: -600, z: 300, r: 2 }, delay: 1.3 },
  { id: 'g7', kind: 'flow', w: 300, t0: 18, t1: 21, to: { x: 0, y: 40, z: 480, r: 0 }, delay: 0.4 },
];

const Kinetic: React.FC<{ index: number; compact: boolean; time: ReturnType<typeof useMotionValue<number>> }> = ({ index, compact, time }) => {
  const cue = cues[index];
  const bgY = useTransform(time, [9.8, 15.2], ['20%', '80%']);
  return (
    <AnimatePresence mode="wait">
      {cue && (
        <motion.div
          key={index}
          className={`pointer-events-none absolute inset-x-0 z-10 px-5 sm:px-8 lg:px-12 ${cue.mask ? 'text-center' : 'text-left'} ${compact ? 'text-center' : ''}`}
          style={{ top: compact ? '11%' : '14%' }}
          exit={{ opacity: 0, filter: 'blur(14px)', transition: { duration: 0.45 } }}
        >
          {cue.lines.map((line, li) => (
            <div key={line} className="overflow-hidden" style={{ perspective: 900 }}>
              <div
                className="font-display uppercase leading-[0.9] tracking-[-0.03em]"
                style={{
                  fontSize: cue.mask ? 'clamp(3.4rem, 17vw, 17rem)' : 'clamp(2.6rem, 7.6vw, 8rem)',
                  ...(cue.mask
                    ? {}
                    : { color: li % 2 === 1 ? '#D4AF37' : '#fff' }),
                }}
              >
                {cue.mask ? (
                  <motion.span
                    className="inline-block"
                    initial={{ opacity: 0, y: 60, rotateX: -70 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.9, ease: easeOutExpo }}
                    style={{
                      backgroundImage: `linear-gradient(rgba(255,255,255,0.38),rgba(255,255,255,0.38)), url(${imark})`,
                      backgroundSize: '100% 100%, 160% auto',
                      backgroundPositionX: '0%, 50%',
                      backgroundPositionY: bgY,
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      color: 'transparent',
                      WebkitTextStroke: '1px rgba(255,255,255,0.35)',
                    }}
                  >
                    {line}
                  </motion.span>
                ) : (
                  Array.from(line).map((ch, ci) => (
                    <motion.span
                      key={ci}
                      className="inline-block whitespace-pre"
                      initial={{ opacity: 0, y: '70%', rotateX: -80, filter: 'blur(8px)' }}
                      animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                      transition={{ duration: 0.8, delay: li * 0.12 + ci * 0.035, ease: easeOutExpo }}
                    >
                      {ch}
                    </motion.span>
                  ))
                )}
              </div>
            </div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const CinematicHero: React.FC = () => {
  const reduced = useReducedMotion();
  const time = useMotionValue(reduced ? REDUCED_T : 0);
  const [playing, setPlaying] = useState(!reduced);
  const [ended, setEnded] = useState(false);
  const [cueIndex, setCueIndex] = useState(() => cueAt(reduced ? REDUCED_T : 0));
  const [size, setSize] = useState({ w: 1440, h: 900 });
  const sectionRef = useRef<HTMLElement>(null);
  const playingRef = useRef(playing);
  const visibleRef = useRef(true);
  playingRef.current = playing;

  const lite = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    const n = navigator as Navigator & { deviceMemory?: number };
    return (n.hardwareConcurrency ?? 8) <= 4 || (n.deviceMemory ?? 8) <= 4;
  }, []);

  useMotionValueEvent(time, 'change', (t) => {
    const i = cueAt(t);
    setCueIndex((c) => (c === i ? c : i));
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visibleRef.current = e.isIntersecting; }, { threshold: 0.05 });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (playingRef.current && visibleRef.current && !document.hidden) {
        const n = time.get() + dt;
        if (n >= END) {
          time.set(END);
          setPlaying(false);
          setEnded(true);
        } else time.set(n);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const seek = (e: Event) => {
      const t = (e as CustomEvent<number>).detail;
      time.set(Math.max(0, Math.min(END, Number(t))));
      setPlaying(false);
      setEnded(false);
    };
    window.addEventListener('hero:seek', seek);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('hero:seek', seek); };
  }, [time]);

  const toggle = useCallback(() => {
    if (ended || time.get() >= END) {
      time.set(0);
      setEnded(false);
      setPlaying(true);
    } else setPlaying((p) => !p);
  }, [ended, time]);

  const skip = useCallback(() => {
    time.set(END);
    setPlaying(false);
    setEnded(true);
  }, [time]);

  const compact = size.w < 768;
  const k = compact ? 0.52 : 1;
  const worldScale = compact ? Math.min(size.w / 1000, 0.62) : Math.min(size.w / 1500, size.h / 880) * 0.74;
  const worldTop = compact ? '46%' : '57%';
  const worldLeft = compact ? '50%' : '66%';

  // Camera
  const camRx = useTransform(time, [0, 3.8, 7, 12, 16, 20.5], compact ? [-28, -24, -20, -22, -18, -14] : [-34, -27, -20, -22, -18, -13]);
  const camRy = useTransform(time, [0, 3.8, 7, 12, 16, 20.5], [-38, -28, -12, 18, -10, -3]);
  const camRz = useTransform(time, [0, 7, 12, 16, 20.5], [0, 1.5, -2, 1, 0]);
  const camS = useTransform(time, [0, 3.8, 9.6, 12.5, 16, 20.5], [0.72, 0.9, 1, 0.78, 0.9, 1.08]);
  const worldOpacity = useTransform(time, [0, 1.2], [0, 1]);

  const brandBg = useTransform(time, [20.2, 21.4], [0, 1]);
  const brandOpacity = useTransform(time, [21, 22.2], [0, 1]);
  const brandY = useTransform(time, [21, 22.4], [24, 0], { ease: easeOutExpo });
  const progress = useTransform(time, [0, END], [0, 1]);

  return (
    <section
      ref={sectionRef}
      aria-label="Able Digital introduction"
      className="relative grain flex h-[100svh] min-h-[720px] flex-col overflow-hidden bg-[#070707] text-white"
    >
      {/* Atmosphere */}
      <div className="absolute inset-0" aria-hidden="true" style={{ background: 'radial-gradient(ellipse at 60% 55%, #1b1710 0%, #0a0a0a 60%)' }} />
      {!lite && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="hero-bokeh absolute rounded-full"
              style={{
                left: `${(i * 83) % 100}%`,
                top: `${(i * 47) % 90}%`,
                width: 40 + ((i * 37) % 90),
                height: 40 + ((i * 37) % 90),
                background: i % 3 === 0 ? 'rgba(212,175,55,0.35)' : 'rgba(150,170,255,0.22)',
                filter: 'blur(18px)',
                animationDelay: `${i * 0.7}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* 3D world */}
      <motion.div aria-hidden="true" className="absolute inset-0" style={{ opacity: worldOpacity }}>
        <div
          className="absolute"
          style={{
            left: worldLeft,
            top: worldTop,
            width: 0,
            height: 0,
            perspective: 3000,
            perspectiveOrigin: '0px -160px',
            transform: `scale(${worldScale})`,
          }}
        >
          <motion.div
            className="absolute left-0 top-0"
            style={{ transformStyle: 'preserve-3d', rotateX: camRx, rotateY: camRy, rotateZ: camRz, scale: camS, transformOrigin: '0px -140px 200px' }}
          >
            <Laptop3D time={time} slides={slides} lite={lite} />
            {cards.map((c) => (
              <HeroCard key={c.id} time={time} c={c} origin={{ y: -240 }} k={k} lite={lite} />
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Kinetic headline (decorative) */}
      <div aria-hidden="true" className="absolute inset-0 pt-0">
        <Kinetic index={cueIndex} compact={compact} time={time} />
      </div>

      {/* Final brand reveal */}
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-black" style={{ opacity: brandBg }} />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 z-10 flex flex-col items-center text-center"
        style={{ top: compact ? '16%' : '18%', opacity: brandOpacity, y: brandY }}
      >
        <img src="/brand/able-digital-logo.webp" alt="" className="h-20 w-auto md:h-28" />
        <p className="font-display mt-6 text-2xl uppercase tracking-[0.35em] md:text-4xl">Able Digital Agency</p>
        <p className="mt-3 text-sm text-white/65 md:text-lg">Built for businesses ready to grow.</p>
      </motion.div>

      {/* Persistent, accessible headline + CTAs */}
      <div className="pointer-events-none relative z-20 mt-auto">
        <div className="absolute inset-x-0 bottom-0 top-[-80px] bg-gradient-to-t from-black/90 via-black/60 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-[1500px] px-5 pb-8 sm:px-8 md:pb-10 lg:px-12">
          <p className="eyebrow mb-3 text-[#D4AF37]">Web Experiences · AI Solutions · Search Visibility · Business Growth</p>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h1 className="font-display max-w-3xl text-[1.7rem] font-medium leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
              We Build Digital Experiences That Grow Businesses.
            </h1>
            <div className="pointer-events-auto flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-black no-underline transition-transform hover:-translate-y-0.5"
              >
                Start Your Project <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white no-underline transition-colors hover:border-white hover:bg-white/10"
              >
                Explore Our Work
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Playback controls */}
      <div className="absolute right-4 bottom-[20.5rem] z-30 flex items-center gap-2 sm:right-8 md:bottom-[7.5rem]">
        <button
          type="button"
          onClick={toggle}
          aria-label={ended ? 'Replay intro animation' : playing ? 'Pause intro animation' : 'Play intro animation'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white transition-colors hover:bg-white/15"
        >
          {ended ? <RotateCcw size={16} /> : playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <button
          type="button"
          onClick={skip}
          aria-label="Skip intro animation"
          className="flex h-10 items-center gap-1.5 rounded-full border border-white/30 bg-black/50 px-4 text-[0.65rem] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white/15"
        >
          Skip <SkipForward size={14} />
        </button>
      </div>
      <motion.div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-30 h-[2px] origin-left bg-[#D4AF37]" style={{ scaleX: progress }} />
    </section>
  );
};

export default CinematicHero;
