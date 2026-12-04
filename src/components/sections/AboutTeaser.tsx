import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/agency/Reveal';
import { bio, agencyServices } from '@/data/agency';

const AboutTeaser: React.FC = () => (
  <section id="about" className="bg-[#e9e8e4] text-[#0b0b0b] py-24 md:py-36">
    <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12 grid gap-12 lg:grid-cols-12">
      <Reveal className="lg:col-span-5">
        <p className="eyebrow text-black/50 mb-4">Your digital growth partner</p>
        <h2 className="display-lg">Built around leads, customers and booked jobs</h2>
        <p className="mt-8 max-w-xl text-base md:text-lg leading-relaxed text-black/70">{bio.short}</p>
        <Link
          to="/about"
          className="mt-10 inline-flex items-center gap-2 no-underline rounded-full border border-black/30 px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-black transition-colors hover:bg-black hover:text-white"
        >
          Why Able Digital <ArrowUpRight size={15} />
        </Link>
      </Reveal>

      <Reveal className="lg:col-span-7" delay={0.1}>
        <ul className="grid gap-px border border-black/15 bg-black/15 sm:grid-cols-2">
          {agencyServices.map((s) => (
            <li key={s.id} className="bg-[#e9e8e4] p-6">
              <p className="font-display text-sm tabular-nums text-black/35">{s.number}</p>
              <h3 className="mt-2 font-display text-lg uppercase leading-tight tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-black/60">{s.short}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

export default AboutTeaser;
