import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/agency/Reveal';
import { journey } from '@/data/agency';

const outcomes = [
  { title: 'More leads', body: 'Be found on Google and Maps by people who are actively looking for what you do.' },
  { title: 'More customers', body: 'Turn visitors into enquiries with pages, forms and fast follow-up that build trust.' },
  { title: 'More booked jobs', body: 'Connect enquiries to calls, quotes and bookings so fewer opportunities slip away.' },
];

const Intro: React.FC = () => (
  <section id="intro" className="bg-[#e9e8e4] text-[#0b0b0b] py-24 md:py-36">
    <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
      <Reveal>
        <h2 className="display-lg max-w-6xl">
          Not just better websites. <span className="text-black/35">Better business outcomes.</span>
        </h2>
      </Reveal>

      <div className="mt-14 md:mt-20 grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-5 md:col-start-8" delay={0.1}>
          <p className="text-base md:text-lg leading-relaxed text-black/70">
            Able Digital is a digital growth agency for service businesses. We join up your website, search visibility,
            lead capture, ads and automation so more of the people who find you become booked jobs and paying customers.
          </p>
          <Link
            to="/services"
            className="link-underline mt-8 inline-flex items-center gap-2 no-underline text-xs font-semibold uppercase tracking-[0.2em] text-black"
          >
            Explore our services <ArrowUpRight size={15} />
          </Link>
        </Reveal>
      </div>

      <div className="mt-20 md:mt-28 grid gap-px border border-black/15 bg-black/15 md:grid-cols-3">
        {outcomes.map((o, i) => (
          <div key={o.title} className="bg-[#e9e8e4]">
            <Reveal delay={i * 0.08} className="h-full">
              <div className="h-full p-7 md:p-10">
                <h3 className="display-md" style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.4rem)' }}>{o.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-black/65">{o.body}</p>
              </div>
            </Reveal>
          </div>
        ))}
      </div>

      <Reveal className="mt-16 md:mt-24">
        <p className="eyebrow text-black/50 mb-5">From being online to being in demand</p>
        <ol className="flex flex-wrap items-center gap-x-3 gap-y-3 font-display text-lg uppercase tracking-tight md:text-2xl">
          {journey.map((j, i) => (
            <li key={j} className="flex items-center gap-3">
              <span className={i === journey.length - 1 ? 'text-[#8a6d12]' : ''}>{j}</span>
              {i < journey.length - 1 && <ArrowUpRight size={18} className="text-black/30" />}
            </li>
          ))}
        </ol>
      </Reveal>
    </div>
  </section>
);

export default Intro;
