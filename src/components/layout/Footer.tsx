import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { agencyServices, brand, contactLines } from '@/data/agency';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative grain overflow-hidden bg-[#0b0b0b] text-white">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12 pt-20 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3 no-underline text-white">
              <img
                src="/brand/able-digital-logo.webp"
                alt="Able Digital gold AD logo"
                width={64}
                height={64}
                className="h-16 w-16 rounded-xl object-cover"
              />
              <span className="font-display text-xl font-medium uppercase tracking-[0.14em]">
                Able<span className="text-[#D4AF37]">Digital</span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              Websites, SEO, Google Business Profile, lead generation, paid ads and automation for businesses that want more leads, more customers and more booked jobs.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow text-white/45 mb-5">Studio</p>
            <ul className="space-y-3 text-sm">
              {[
                { l: 'Work', p: '/projects' },
                { l: 'Services', p: '/services' },
                { l: 'About', p: '/about' },
                { l: 'Contact', p: '/contact' },
              ].map((i) => (
                <li key={i.p}>
                  <Link to={i.p} className="link-underline no-underline text-white/80 hover:text-white">
                    {i.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow text-white/45 mb-5">Services</p>
            <ul className="space-y-3 text-sm">
              {agencyServices.map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`} className="link-underline no-underline text-white/80 hover:text-white">
                    {s.title.replace(' Websites', '').replace('Search Engine Optimisation', 'SEO')}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-white/45 mb-5">Get in touch</p>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <a href={`mailto:${brand.email}`} className="link-underline no-underline text-white">
                  {brand.email}
                </a>
              </li>
              {contactLines.map((c) => (
                <li key={c.id}>
                  <a href={c.phoneHref} className="link-underline no-underline text-white/80 hover:text-white">
                    {c.phoneDisplay}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={contactLines[0].whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 no-underline text-[#D4AF37]"
                >
                  WhatsApp us <ArrowUpRight size={14} />
                </a>
              </li>
              <li className="text-white/50">Serving clients worldwide — remote</li>
            </ul>
          </div>
        </div>

        <p
          className="display-xl select-none mt-20 md:mt-28 text-white/[0.06] whitespace-nowrap overflow-hidden"
          style={{ fontSize: 'clamp(3rem, 15.5vw, 15rem)' }}
          aria-hidden="true"
        >
          Able Digital
        </p>

        <div className="py-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/45">
          <p>© {year} Able Digital. All rights reserved.</p>
          <p>{brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
