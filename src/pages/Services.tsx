import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import PageHeader from '@/components/agency/PageHeader';
import Reveal from '@/components/agency/Reveal';
import Process from '@/components/sections/Process';
import ContactBlock from '@/components/sections/ContactBlock';
import { agencyServices } from '@/data/agency';

const Services: React.FC = () => (
  <>
    <Helmet>
      <title>Services | Web Design, WordPress, Elementor Pro, SEO & Lead Generation | Able Digital</title>
      <meta
        name="description"
        content="Website design and development, WordPress, Elementor Pro, SEO, digital marketing and lead generation, and Google Business Profile optimisation from Able Digital."
      />
    </Helmet>
    <div className="min-h-screen flex flex-col bg-[#0b0b0b]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Services"
          title={
            <>
              Everything you need to get found and get enquiries
            </>
          }
          intro="Six connected services, from the website itself to the search visibility, local presence and campaigns that bring customers to it."
        />

        <section className="bg-[#e9e8e4] text-[#0b0b0b]">
          <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
            {agencyServices.map((s) => (
              <article key={s.id} id={s.id} className="border-b border-black/15 py-16 md:py-24 last:border-b-0">
                <div className="grid gap-10 lg:grid-cols-12">
                  <Reveal className="lg:col-span-5">
                    <span className="font-display text-sm tabular-nums text-black/40">{s.number}</span>
                    <h2 className="display-md mt-3" style={{ fontSize: 'clamp(1.9rem, 4vw, 3.4rem)' }}>
                      {s.title}
                    </h2>
                    <p className="mt-6 max-w-md text-base leading-relaxed text-black/70">{s.short}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {s.tools.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-black/25 px-3 py-1 text-[0.68rem] uppercase tracking-[0.14em] text-black/65"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </Reveal>

                  <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
                    <p className="text-base md:text-lg leading-relaxed text-black/75">{s.description}</p>
                    <p className="eyebrow text-black/45 mt-10 mb-4">What&apos;s included</p>
                    <ul className="space-y-3">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-3 text-sm md:text-base text-black/80">
                          <Check size={18} className="mt-1 shrink-0 text-[#a8871c]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className="link-underline mt-8 inline-flex items-center gap-2 no-underline text-xs font-semibold uppercase tracking-[0.2em] text-black"
                    >
                      Ask about this service <ArrowUpRight size={14} />
                    </Link>
                  </Reveal>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Process />
        <ContactBlock />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  </>
);

export default Services;
