import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/agency/Reveal';
import { portfolioSites, type PortfolioSite } from '@/data/portfolio';
import { featuredTitles, moreBuilds } from '@/data/agency';

const hostname = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

const WorkCard: React.FC<{ site: PortfolioSite; large?: boolean; index: number }> = ({ site, large, index }) => (
  <Reveal delay={(index % 2) * 0.08}>
    <a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block no-underline text-inherit"
      aria-label={`${site.title} — view live website`}
    >
      <div className={`relative overflow-hidden bg-black/10 ${large ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
        <img
          src={site.image}
          alt={`${site.title} website homepage screenshot`}
          loading="lazy"
          decoding="async"
          width={1280}
          height={800}
          className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/40" />
        <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-black opacity-0 translate-y-3 transition-all duration-400 group-hover:opacity-100 group-hover:translate-y-0">
          View project <ArrowUpRight size={14} />
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl md:text-2xl uppercase tracking-tight font-medium">{site.title}</h3>
          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-black/50">{site.category}</p>
        </div>
        <span className="hidden sm:block text-xs text-black/45 pt-1.5">{hostname(site.url)}</span>
      </div>
    </a>
  </Reveal>
);

interface SelectedWorkProps {
  /** Home page mode: show a curated set with a link to the full page. */
  compact?: boolean;
}

const SelectedWork: React.FC<SelectedWorkProps> = ({ compact }) => {
  const [active, setActive] = useState('All');

  const featured = useMemo(
    () =>
      featuredTitles
        .map((t) => portfolioSites.find((s) => s.title === t))
        .filter((s): s is PortfolioSite => Boolean(s)),
    [],
  );

  const categories = useMemo(() => ['All', ...Array.from(new Set(portfolioSites.map((s) => s.category)))], []);
  const list = compact ? featured : active === 'All' ? portfolioSites : portfolioSites.filter((s) => s.category === active);

  return (
    <section id="work" className="bg-[#e9e8e4] text-[#0b0b0b] py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12 md:mb-16">
          <Reveal>
            <p className="eyebrow text-black/50 mb-4">Selected work</p>
            <h2 className="display-lg">
              Websites we&apos;ve
              <br />
              brought to life
            </h2>
          </Reveal>
          {compact && (
            <Reveal delay={0.1}>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 no-underline rounded-full border border-black/30 px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-black transition-colors hover:bg-black hover:text-white"
              >
                View all projects <ArrowUpRight size={15} />
              </Link>
            </Reveal>
          )}
        </div>

        {!compact && (
          <div className="flex flex-wrap gap-2 mb-12" role="tablist" aria-label="Filter projects by industry">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active === c}
                onClick={() => setActive(c)}
                className={`rounded-full border px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  active === c
                    ? 'border-black bg-black text-white'
                    : 'border-black/25 text-black/70 hover:border-black hover:text-black'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {list.map((site, i) => (
            <div key={site.url} className={compact && i === 0 ? 'md:col-span-2' : ''}>
              <WorkCard site={site} large={compact && i === 0} index={i} />
            </div>
          ))}
        </div>

        {!compact && active === 'All' && (
          <div className="mt-28">
            <Reveal>
              <p className="eyebrow text-black/50 mb-4">More builds</p>
              <h3 className="display-md max-w-3xl">Marketplaces, institutions and demo builds</h3>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-black/60">
                Additional websites and web apps we&apos;ve built. Each is labelled as a live site, a preview
                deployment or a demo build, so you know exactly what you&apos;re looking at.
              </p>
            </Reveal>
            <ul className="mt-10 border-t border-black/15">
              {moreBuilds.map((b) => (
                <li key={b.url} className="border-b border-black/15">
                  <a
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-wrap items-center gap-x-6 gap-y-1 py-5 no-underline text-inherit"
                  >
                    <span className="font-display text-lg md:text-xl uppercase tracking-tight flex-1 min-w-[12rem] transition-transform duration-300 group-hover:translate-x-2">
                      {b.name}
                    </span>
                    <span className="text-sm text-black/55 flex-1 min-w-[12rem]">{b.type}</span>
                    <span className="rounded-full border border-black/25 px-3 py-1 text-[0.65rem] uppercase tracking-[0.14em] text-black/65">
                      {b.tag}
                    </span>
                    <ArrowUpRight size={18} className="text-black/40 transition-colors group-hover:text-black" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default SelectedWork;
