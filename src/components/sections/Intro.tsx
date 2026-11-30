import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/agency/Reveal';
import { portfolioSites } from '@/data/portfolio';
import { moreBuilds, agencyServices } from '@/data/agency';

const Intro: React.FC = () => {
  const industries = new Set(portfolioSites.map((s) => s.category)).size;
  const stats = [
    { value: `${portfolioSites.length + moreBuilds.length}`, label: 'Websites featured' },
    { value: `${industries}`, label: 'Industries covered' },
    { value: `${agencyServices.length}`, label: 'Core services' },
    { value: 'Global', label: 'Remote, worldwide' },
  ];

  return (
    <section id="intro" className="bg-[#e9e8e4] text-[#0b0b0b] py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <h2 className="display-lg max-w-6xl">
            We design and build websites that bring in customers.{' '}
            <span className="text-black/35">We strive for perfection in every detail.</span>
          </h2>
        </Reveal>

        <div className="mt-14 md:mt-20 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5 md:col-start-8" delay={0.1}>
            <p className="text-base md:text-lg leading-relaxed text-black/70 uppercase tracking-wide">
              Able Digital is a web design and growth studio for service businesses, combining websites in WordPress,
              Elementor Pro and custom code with SEO, Google Business Profile optimisation and lead generation.
            </p>
            <Link
              to="/about"
              className="link-underline mt-8 inline-flex items-center gap-2 no-underline text-xs font-semibold uppercase tracking-[0.2em] text-black"
            >
              Read more <ArrowUpRight size={15} />
            </Link>
          </Reveal>
        </div>

        <dl className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 border-t border-black/15">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07}>
              <div className="py-8 md:py-10 pr-4 md:border-r md:last:border-r-0 border-black/15 md:pl-6 md:first:pl-0">
                <dd className="display-lg !leading-none">{s.value}</dd>
                <dt className="mt-3 eyebrow text-black/55">{s.label}</dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Intro;
