import React from 'react';
import { MotionValue, motion, useTransform } from 'framer-motion';
import { Bell, CalendarCheck, Check, MapPin, MessageCircle, Search, Star } from 'lucide-react';
import { easeOutBack } from './timeline';

export interface CardSpec {
  id: string;
  t0: number;
  t1: number;
  to: { x: number; y: number; z: number; r: number };
  w: number;
  kind: 'shot' | 'search' | 'map' | 'reviews' | 'chat' | 'enquiry' | 'booking' | 'flow';
  src?: string;
  label?: string;
  delay?: number;
}

const glass = 'rounded-2xl border border-white/15 bg-[#14161c]/90 text-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]';

const Body: React.FC<{ c: CardSpec; lite: boolean }> = ({ c }) => {
  switch (c.kind) {
    case 'shot':
      return (
        <div className="overflow-hidden rounded-xl border border-white/20 bg-black shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
          <img src={c.src} alt="" draggable={false} loading="lazy" decoding="async" className="block w-full" style={{ aspectRatio: '16/10', objectFit: 'cover', objectPosition: 'top' }} />
          {c.label && <div className="bg-black/80 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-white/70">{c.label}</div>}
        </div>
      );
    case 'search':
      return (
        <div className={`${glass} p-4`}>
          <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-[13px]"><Search size={14} /> plumber near me</div>
          <div className="mt-3 space-y-2">
            <div className="rounded-lg border border-[#D4AF37]/70 bg-[#D4AF37]/10 p-2.5">
              <div className="h-2 w-2/3 rounded bg-[#D4AF37]" />
              <div className="mt-1.5 h-1.5 w-full rounded bg-white/25" />
              <p className="mt-1.5 text-[10px] uppercase tracking-[0.14em] text-[#D4AF37]">Found first</p>
            </div>
            {[0, 1].map((i) => (
              <div key={i} className="rounded-lg bg-white/5 p-2.5"><div className="h-2 w-1/2 rounded bg-white/25" /><div className="mt-1.5 h-1.5 w-5/6 rounded bg-white/15" /></div>
            ))}
          </div>
        </div>
      );
    case 'map':
      return (
        <div className={`${glass} overflow-hidden`}>
          <div className="relative h-[130px]" style={{ background: 'linear-gradient(#1c2230,#131824)', backgroundImage: 'linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px)', backgroundSize: '26px 26px' }}>
            <div className="absolute left-[42%] top-[30%] flex h-9 w-9 items-center justify-center rounded-full bg-[#D4AF37] text-black shadow-[0_0_30px_rgba(212,175,55,0.7)]"><MapPin size={18} /></div>
            <div className="absolute left-[68%] top-[58%] h-3 w-3 rounded-full bg-white/40" />
            <div className="absolute left-[18%] top-[64%] h-3 w-3 rounded-full bg-white/40" />
          </div>
          <div className="px-3.5 py-3 text-[12px]"><p className="font-semibold">Google Business Profile</p><p className="text-white/55">Local search, optimised</p></div>
        </div>
      );
    case 'reviews':
      return (
        <div className={`${glass} p-4`}>
          <div className="flex gap-1 text-[#D4AF37]">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={18} fill="currentColor" />)}</div>
          <p className="mt-2.5 text-[13px] font-semibold">Review requests, handled</p>
          <p className="mt-1 text-[11px] text-white/55">Build trust where customers decide.</p>
        </div>
      );
    case 'chat':
      return (
        <div className={`${glass} space-y-2 p-3.5 text-[12px]`}>
          <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white/10 px-3 py-2">Hi, how can we help today?</div>
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[#D4AF37] px-3 py-2 text-black">I'd like a quote.</div>
          <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-white/45"><MessageCircle size={12} /> Instant reply</div>
        </div>
      );
    case 'enquiry':
      return (
        <div className={`${glass} flex items-center gap-3 p-3.5`}>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D4AF37] text-black"><Bell size={16} /></span>
          <div className="text-[12px]"><p className="font-semibold">New enquiry</p><p className="text-white/55">Quote request received</p></div>
        </div>
      );
    case 'booking':
      return (
        <div className={`${glass} flex items-center gap-3 p-3.5`}>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-black"><CalendarCheck size={16} /></span>
          <div className="text-[12px]"><p className="font-semibold">Booking confirmed</p><p className="text-white/55">Customer added to calendar</p></div>
        </div>
      );
    case 'flow':
      return (
        <div className={`${glass} flex items-center justify-between gap-2 p-3.5 text-[11px]`}>
          {['Lead', 'Reply', 'Booked'].map((n, i) => (
            <React.Fragment key={n}>
              <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">{i === 2 && <Check size={12} className="text-emerald-400" />}{n}</span>
              {i < 2 && <span className="h-px flex-1 bg-gradient-to-r from-[#D4AF37] to-white/20" />}
            </React.Fragment>
          ))}
        </div>
      );
  }
};

const HeroCard: React.FC<{ time: MotionValue<number>; c: CardSpec; origin: { y: number }; k: number; lite: boolean }> = ({ time, c, origin, k, lite }) => {
  const p = useTransform(time, [c.t0, c.t0 + 1.2], [0, 1], { ease: easeOutBack });
  const x = useTransform(p, [0, 1], [0, c.to.x * k]);
  const y = useTransform(p, [0, 1], [origin.y, c.to.y]);
  const z = useTransform(p, [0, 1], [10, c.to.z]);
  const scale = useTransform(p, [0, 1], [0.25, 1]);
  const rotateZ = useTransform(p, [0, 1], [0, c.to.r]);
  const opacity = useTransform(time, [c.t0, c.t0 + 0.35, c.t1, c.t1 + 0.7], [0, 1, 1, 0]);
  return (
    <motion.div
      className="pointer-events-none absolute"
      style={{ left: -c.w / 2, top: -c.w * 0.3, width: c.w, x, y, z, scale, rotateZ, opacity }}
    >
      <div className={lite ? '' : 'hero-float'} style={{ animationDelay: `${c.delay ?? 0}s` }}>
        <Body c={c} lite={lite} />
      </div>
    </motion.div>
  );
};

export default HeroCard;
