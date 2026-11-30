import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/agency/Reveal';
import { agencyServices } from '@/data/agency';

/** "We do" — large uppercase service rows that expand on hover/focus/tap. */
const ServicesList: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="relative grain overflow-hidden bg-[#0b0b0b] text-white py-24 md:py-36">
      <div className="relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow text-[#D4AF37] mb-5">What we do</p>
              <h2 className="display-lg">
                We
                <br />
                do
              </h2>
              <p className="mt-8 max-w-sm text-sm leading-relaxed text-white/60">
                Six connected services, from the website itself to the search visibility and campaigns that bring
                customers to it.
              </p>
              <Link
                to="/services"
                className="mt-8 inline-flex items-center gap-2 no-underline rounded-full border border-white/30 px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-black"
              >
                All services <ArrowUpRight size={15} />
              </Link>
            </Reveal>
          </div>

          <ul className="lg:col-span-8 border-t border-white/15">
            {agencyServices.map((s, i) => {
              const isActive = active === i;
              return (
                <li key={s.id} className="border-b border-white/15">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-expanded={isActive}
                    className="w-full text-left py-6 md:py-8 flex items-baseline gap-5 md:gap-8 group"
                  >
                    <span className="font-display text-sm tabular-nums text-white/40 w-8 shrink-0">{s.number}</span>
                    <span
                      className={`display-md flex-1 transition-colors duration-300 ${
                        isActive ? 'text-[#D4AF37]' : 'text-white group-hover:text-white/80'
                      }`}
                      style={{ fontSize: 'clamp(1.35rem, 3vw, 2.6rem)' }}
                    >
                      {s.title}
                    </span>
                    <ArrowUpRight
                      size={26}
                      className={`shrink-0 transition-all duration-300 ${
                        isActive ? 'text-[#D4AF37] translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.21, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pl-[3.25rem] md:pl-[4.5rem] pb-8 pr-2 md:pr-14">
                          <p className="text-sm md:text-base leading-relaxed text-white/65 max-w-2xl">{s.short}</p>
                          <div className="mt-5 flex flex-wrap items-center gap-2">
                            {s.tools.map((t) => (
                              <span
                                key={t}
                                className="rounded-full border border-white/20 px-3 py-1 text-[0.68rem] uppercase tracking-[0.14em] text-white/70"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                          <Link
                            to={`/services#${s.id}`}
                            className="link-underline mt-6 inline-flex items-center gap-1.5 no-underline text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]"
                          >
                            Learn more <ArrowUpRight size={14} />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ServicesList;
