import React from 'react';
import Reveal from '@/components/agency/Reveal';
import { processSteps } from '@/data/agency';

const Process: React.FC = () => (
  <section id="process" className="bg-[#f3f2ee] text-[#0b0b0b] py-24 md:py-36">
    <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
      <Reveal>
        <p className="eyebrow text-black/50 mb-4">How we work</p>
        <h2 className="display-lg max-w-4xl">From first call to a site that works for you</h2>
      </Reveal>

      <ol className="mt-16 md:mt-24 grid gap-px bg-black/15 border border-black/15 md:grid-cols-4">
        {processSteps.map((s, i) => (
          <li key={s.number} className="bg-[#f3f2ee]">
            <Reveal delay={i * 0.08} className="h-full">
              <div className="h-full p-7 md:p-9 flex flex-col">
                <span className="font-display text-5xl md:text-6xl font-medium text-black/15 leading-none">{s.number}</span>
                <h3 className="display-md mt-12 md:mt-20" style={{ fontSize: 'clamp(1.5rem, 2.4vw, 2.2rem)' }}>
                  {s.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-black/65">{s.body}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
