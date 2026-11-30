import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import PageHeader from '@/components/agency/PageHeader';
import Reveal from '@/components/agency/Reveal';
import LocalClock from '@/components/agency/LocalClock';
import { brand, contactLines } from '@/data/agency';

const expect = [
  'A review of how potential customers discover you.',
  'Honest feedback on your website and enquiry journey.',
  'Practical ideas for SEO, Google Business Profile, ads and lead follow-up.',
  'A clear discussion of next steps and whether we are a fit.',
];

const audience = [
  'Businesses in any industry: home services, construction, real estate, automotive, professional services, retail, education and more.',
  'Already operating with real revenue and capacity to serve new customers.',
  'Owners ready to invest in a long-term growth partnership.',
];

const Contact: React.FC = () => {
  const whatsappMessage = encodeURIComponent("Hi Able Digital, I'd like to request a free growth audit. My business is: ");
  const emailHref = `mailto:${brand.email}?subject=${encodeURIComponent('Free Growth Audit Request')}&body=${encodeURIComponent(
    'Business name:\nWebsite:\nLocation served:\nMain growth challenge:',
  )}`;

  return (
    <>
      <Helmet>
        <title>Contact | Get a Free Growth Audit | Able Digital</title>
        <meta
          name="description"
          content="Tell us where your business needs more customers. Request a free audit of your website, search visibility and lead follow-up from Able Digital."
        />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-[#0b0b0b]">
        <Navbar />
        <main className="flex-1">
          <PageHeader
            eyebrow="Free growth audit"
            title="Let's get you more qualified enquiries"
            intro="Tell us where your business needs more customers. We'll discuss your current visibility, website, lead capture, follow-up and booking opportunities."
          />

          <section className="bg-[#e9e8e4] text-[#0b0b0b] py-20 md:py-28">
            <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12 grid gap-14 lg:grid-cols-12">
              <Reveal className="lg:col-span-6">
                <p className="eyebrow text-black/50 mb-5">What to expect</p>
                <ul className="space-y-4">
                  {expect.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-base md:text-lg text-black/80">
                      <Check size={20} className="mt-1 shrink-0 text-[#a8871c]" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>

                <p className="eyebrow text-black/50 mt-14 mb-5">Who this is for</p>
                <ul className="space-y-3">
                  {audience.map((i) => (
                    <li key={i} className="text-sm md:text-base leading-relaxed text-black/65">
                      — {i}
                    </li>
                  ))}
                </ul>

                <div className="mt-12 flex flex-wrap gap-3">
                  <a
                    href={`${contactLines[0].whatsapp}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 no-underline rounded-full bg-[#0b0b0b] px-7 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white transition-transform hover:-translate-y-0.5"
                  >
                    <MessageCircle size={16} /> Chat on WhatsApp
                  </a>
                  <a
                    href={emailHref}
                    className="inline-flex items-center gap-2 no-underline rounded-full border border-black/30 px-7 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-black transition-colors hover:bg-black hover:text-white"
                  >
                    <Mail size={16} /> Send an email
                  </a>
                </div>
              </Reveal>

              <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.1}>
                <div className="border border-black/15 bg-[#f3f2ee]">
                  <div className="p-7 md:p-9 border-b border-black/15">
                    <p className="eyebrow text-black/45">Email</p>
                    <a href={`mailto:${brand.email}`} className="link-underline mt-3 inline-block no-underline font-display text-xl md:text-2xl text-black break-all">
                      {brand.email}
                    </a>
                  </div>
                  {contactLines.map((c) => (
                    <div key={c.id} className="p-7 md:p-9 border-b border-black/15">
                      <div className="flex items-center justify-between gap-4">
                        <p className="eyebrow text-black/45">{c.label}</p>
                        <p className="text-xs text-black/50">
                          {c.region} · <LocalClock timeZone={c.timeZone} className="tabular-nums text-black/80" />
                        </p>
                      </div>
                      <a href={c.phoneHref} className="link-underline mt-3 inline-block no-underline font-display text-xl md:text-2xl text-black">
                        {c.phoneDisplay}
                      </a>
                      <a
                        href={c.whatsapp}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 flex items-center gap-1.5 no-underline text-xs uppercase tracking-[0.18em] text-[#8a6d12]"
                      >
                        WhatsApp <ArrowUpRight size={13} />
                      </a>
                    </div>
                  ))}
                  <div className="p-7 md:p-9 grid grid-cols-2 gap-6 text-sm">
                    <div>
                      <p className="eyebrow text-black/45 mb-1">Serving</p>
                      <p className="text-black/80">Worldwide (remote)</p>
                    </div>
                    <div>
                      <p className="eyebrow text-black/45 mb-1">Response time</p>
                      <p className="text-black/80">Within 1 business day</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
};

export default Contact;
