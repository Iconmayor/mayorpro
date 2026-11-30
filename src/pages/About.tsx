import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import PageHeader from '@/components/agency/PageHeader';
import Reveal from '@/components/agency/Reveal';
import ContactBlock from '@/components/sections/ContactBlock';
import profile from '@/assets/profile.webp';
import { bio, agencyServices } from '@/data/agency';

const About: React.FC = () => (
  <>
    <Helmet>
      <title>About | Able Digital</title>
      <meta
        name="description"
        content="Able Digital is a web design and digital growth studio helping service businesses get found, generate enquiries and book more jobs."
      />
    </Helmet>
    <div className="min-h-screen flex flex-col bg-[#0b0b0b]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="About"
          title="A studio built on craft, clarity and results"
          intro={bio.short}
        />

        <section className="bg-[#e9e8e4] text-[#0b0b0b] py-20 md:py-32">
          <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12 grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <figure className="max-w-sm">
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

            <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.1}>
              <div className="space-y-6 text-base md:text-lg leading-relaxed text-black/75">
                {bio.long.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="eyebrow text-black/45 mt-12 mb-4">What we do</p>
              <div className="flex flex-wrap gap-2">
                {agencyServices.map((s) => (
                  <span key={s.id} className="rounded-full border border-black/25 px-4 py-2 text-[0.7rem] uppercase tracking-[0.14em] text-black/70">
                    {s.title}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-[#f3f2ee] text-[#0b0b0b] py-20 md:py-32">
          <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
            <Reveal>
              <p className="eyebrow text-black/50 mb-4">How we think</p>
              <h2 className="display-lg max-w-3xl">Principles we work by</h2>
            </Reveal>
            <div className="mt-14 grid gap-px bg-black/15 border border-black/15 sm:grid-cols-2 lg:grid-cols-4">
              {bio.principles.map((p, i) => (
                <div key={p.title} className="bg-[#f3f2ee]">
                  <Reveal delay={i * 0.07} className="h-full">
                    <div className="h-full p-7 md:p-9">
                      <h3 className="display-md" style={{ fontSize: 'clamp(1.3rem, 2vw, 1.8rem)' }}>{p.title}</h3>
                      <p className="mt-4 text-sm leading-relaxed text-black/65">{p.body}</p>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactBlock />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  </>
);

export default About;
