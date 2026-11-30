import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/agency/Reveal';
import profile from '@/assets/profile.webp';
import { bio } from '@/data/agency';

const AboutTeaser: React.FC = () => (
  <section id="about" className="bg-[#e9e8e4] text-[#0b0b0b] py-24 md:py-36">
    <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12 grid gap-12 lg:grid-cols-12 items-center">
      <Reveal className="lg:col-span-5">
        <figure className="max-w-md">
          <img
            src={profile}
            alt={`${bio.founder}, ${bio.role}`}
            loading="lazy"
            decoding="async"
            width={1000}
            height={1000}
            className="aspect-square w-full rounded-full object-cover shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]"
          />
          <figcaption className="mt-6 text-center">
            <p className="font-display text-xl uppercase tracking-tight">{bio.founder}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-black/55">{bio.role}</p>
          </figcaption>
        </figure>
      </Reveal>

      <Reveal className="lg:col-span-7" delay={0.1}>
        <p className="eyebrow text-black/50 mb-4">About</p>
        <h2 className="display-lg max-w-3xl">A studio built on craft, clarity and results</h2>
        <p className="mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-black/70">{bio.short}</p>
        <Link
          to="/about"
          className="mt-10 inline-flex items-center gap-2 no-underline rounded-full border border-black/30 px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-black transition-colors hover:bg-black hover:text-white"
        >
          More about us <ArrowUpRight size={15} />
        </Link>
      </Reveal>
    </div>
  </section>
);

export default AboutTeaser;
