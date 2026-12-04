import React from 'react';
import { MotionValue, motion, useTransform } from 'framer-motion';
import { easeInOutSoft } from './timeline';

const W = 760;
const D = 500;
const H = 475;
const T = 16;

export interface Slide {
  src: string;
  start: number;
  pan?: number; // px to scroll for tall pages
}

const SlideLayer: React.FC<{ time: MotionValue<number>; slide: Slide; end: number; i: number }> = ({ time, slide, end, i }) => {
  const opacity = useTransform(time, [slide.start, slide.start + 0.55, end + 0.55, end + 0.56], [0, 1, 1, 0]);
  const scale = useTransform(time, [slide.start, end + 0.6], [1.02, slide.pan ? 1.02 : 1.1]);
  const y = useTransform(time, [slide.start, end + 0.6], [0, slide.pan ? -slide.pan : -18]);
  return (
    <motion.img
      src={slide.src}
      alt=""
      draggable={false}
      loading={i < 2 ? 'eager' : 'lazy'}
      decoding="async"
      className="absolute left-0 top-0 w-full select-none"
      style={{
        opacity,
        scale,
        y,
        transformOrigin: '50% 0%',
        height: slide.pan ? 'auto' : '100%',
        objectFit: 'cover',
        objectPosition: 'top',
        zIndex: i,
      }}
    />
  );
};

const KEY_ROWS = [14, 14, 13, 13, 11];

const Laptop3D: React.FC<{ time: MotionValue<number>; slides: Slide[]; lite: boolean }> = ({ time, slides, lite }) => {
  const lid = useTransform(time, [0, 1.4, 3.9], [-90, -90, 8], { ease: easeInOutSoft });
  const glow = useTransform(time, [2.6, 4.2], [0, 1]);
  const ends = slides.map((s, i) => (slides[i + 1] ? slides[i + 1].start - 0.05 : s.start + 2.4));

  const metal = 'linear-gradient(145deg,#d8dadf 0%,#a9adb4 45%,#c5c8cd 100%)';

  return (
    <div className="absolute left-0 top-0" style={{ transformStyle: 'preserve-3d' }}>
      {/* Desk */}
      <div
        style={{
          position: 'absolute',
          left: -1500,
          top: 0,
          width: 3000,
          height: 2200,
          transformOrigin: 'top center',
          transform: `translate3d(0,${T}px,-800px) rotateX(90deg)`,
          background:
            'radial-gradient(ellipse at 50% 46%, rgba(212,175,55,0.16), transparent 42%), repeating-linear-gradient(90deg,#1b130c 0 120px,#241910 120px 124px,#150e08 124px 250px)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 46%, #000 25%, transparent 68%)',
          maskImage: 'radial-gradient(ellipse at 50% 46%, #000 25%, transparent 68%)',
        }}
      />
      {/* Contact shadow */}
      <div
        style={{
          position: 'absolute',
          left: -W / 2 - 90,
          top: 0,
          width: W + 180,
          height: D + 160,
          transformOrigin: 'top center',
          transform: `translate3d(0,${T + 1}px,-40px) rotateX(90deg)`,
          background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.85), rgba(0,0,0,0) 68%)',
        }}
      />
      {/* Screen light spilling on desk */}
      <motion.div
        style={{
          position: 'absolute',
          left: -W / 2 - 120,
          top: 0,
          width: W + 240,
          height: 620,
          opacity: glow,
          transformOrigin: 'top center',
          transform: `translate3d(0,${T + 2}px,60px) rotateX(90deg)`,
          background: 'radial-gradient(ellipse at 50% 30%, rgba(140,170,255,0.28), rgba(140,170,255,0) 65%)',
        }}
      />

      {/* Base: top deck */}
      <div
        style={{
          position: 'absolute',
          left: -W / 2,
          top: 0,
          width: W,
          height: D,
          transformOrigin: 'top center',
          transform: 'rotateX(90deg)',
          background: metal,
          borderRadius: '6px 6px 24px 24px',
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.35)',
        }}
      >
        <div className="absolute inset-x-[34px] top-[34px] rounded-md bg-[#0d0d10] p-[10px]" style={{ boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.8)' }}>
          {KEY_ROWS.map((n, r) => (
            <div key={r} className="mb-[7px] flex justify-center gap-[6px] last:mb-0">
              {Array.from({ length: n }).map((_, k) => (
                <div
                  key={k}
                  className="rounded-[5px]"
                  style={{
                    width: r === 4 && k === 4 ? 200 : 40,
                    height: 34,
                    background: 'linear-gradient(#26262b,#17171b)',
                    boxShadow: '0 1px 0 rgba(255,255,255,0.08) inset',
                    display: r === 4 && k > 4 ? 'block' : undefined,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        <div
          className="absolute left-1/2 -translate-x-1/2 rounded-xl"
          style={{ top: 300, width: 250, height: 150, border: '1px solid rgba(0,0,0,0.18)', background: 'linear-gradient(#cfd2d7,#bfc3c9)' }}
        />
      </div>
      {/* Base: front lip + sides */}
      <div
        style={{
          position: 'absolute',
          left: -W / 2,
          top: 0,
          width: W,
          height: T,
          transform: `translateZ(${D}px)`,
          background: 'linear-gradient(#e2e4e8,#7e8288)',
          borderRadius: '0 0 22px 22px',
        }}
      />
      {[-1, 1].map((s) => (
        <div
          key={s}
          style={{
            position: 'absolute',
            left: -D / 2,
            top: 0,
            width: D,
            height: T,
            transform: `translate3d(${(s * W) / 2}px,0,${D / 2}px) rotateY(90deg)`,
            background: 'linear-gradient(#b5b8bd,#6f7378)',
          }}
        />
      ))}

      {/* Lid */}
      <motion.div
        style={{
          position: 'absolute',
          left: -W / 2,
          top: -H,
          width: W,
          height: H,
          transformOrigin: '50% 100%',
          rotateX: lid,
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            background: '#050506',
            borderRadius: 18,
            padding: 11,
            boxShadow: lite ? 'none' : '0 0 0 1.5px #2a2b30, 0 0 140px rgba(120,160,255,0.2)',
          }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[8px] bg-[#0b0b0b]">
            {slides.map((s, i) => (
              <SlideLayer key={s.src} time={time} slide={s} end={ends[i]} i={i} />
            ))}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: 'linear-gradient(115deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 32%)', zIndex: 50 }}
            />
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            background: metal,
            borderRadius: 18,
          }}
        >
          <div className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle at 35% 30%, #f1d36a, #b08a1e)' }} />
        </div>
      </motion.div>
    </div>
  );
};

export default Laptop3D;
