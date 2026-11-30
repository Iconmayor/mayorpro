import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import Reveal from '@/components/agency/Reveal';
import LocalClock from '@/components/agency/LocalClock';
import { brand, contactLines } from '@/data/agency';

/** Closing call-to-action with direct contact lines and live local times. */
const ContactBlock: React.FC = () => (
  <section id="contact-cta" className="relative grain overflow-hidden bg-[#0b0b0b] text-white py-24 md:py-36">
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ background: 'radial-gradient(ellipse at 15% 100%, rgba(212,175,55,0.16), transparent 55%)' }}
    />
    <div className="relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
      <Reveal>
        <p className="eyebrow text-[#D4AF37] mb-5">Free customer acquisition audit</p>
        <h2 className="display-xl" style={{ fontSize: 'clamp(3rem, 11vw, 10rem)' }}>
          Let&apos;s talk
        </h2>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-white/65">
          Tell us where your business needs more customers. We&apos;ll review your website, search visibility and
          enquiry journey and suggest practical next steps.
        </p>
      </Reveal>

      <div className="mt-16 md:mt-24 grid gap-px bg-white/15 border border-white/15 md:grid-cols-3">
        <Reveal className="bg-[#0b0b0b]">
          <div className="p-7 md:p-9 h-full flex flex-col">
            <p className="eyebrow text-white/45">Email</p>
            <a
              href={`mailto:${brand.email}`}
              className="link-underline mt-4 self-start no-underline font-display text-xl md:text-2xl text-white break-all"
            >
              {brand.email}
            </a>
            <p className="mt-auto pt-8 text-xs text-white/45">Replies within 1 business day</p>
          </div>
        </Reveal>

        {contactLines.map((c, i) => (
          <Reveal key={c.id} delay={(i + 1) * 0.08} className="bg-[#0b0b0b]">
            <div className="p-7 md:p-9 h-full flex flex-col">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-white/45">{c.label}</p>
                <p className="text-xs text-white/45">
                  {c.region} · <LocalClock timeZone={c.timeZone} className="tabular-nums text-white/80" />
                </p>
              </div>
              <a
                href={c.phoneHref}
                className="link-underline mt-4 self-start no-underline font-display text-xl md:text-2xl text-white"
              >
                {c.phoneDisplay}
              </a>
              <a
                href={c.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-auto pt-8 inline-flex items-center gap-2 no-underline text-xs uppercase tracking-[0.18em] text-[#D4AF37]"
              >
                <MessageCircle size={15} /> WhatsApp <ArrowUpRight size={13} />
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 no-underline rounded-full bg-[#D4AF37] px-7 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-black transition-transform hover:-translate-y-0.5"
          >
            Request your free audit <ArrowUpRight size={16} />
          </Link>
        </div>
      </Reveal>
    </div>
  </section>
);

export default ContactBlock;
