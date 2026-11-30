import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
}

/** Dark editorial header used at the top of inner pages so the fixed navbar always sits on dark. */
const PageHeader: React.FC<PageHeaderProps> = ({ eyebrow, title, intro }) => {
  const reduced = useReducedMotion();
  return (
    <section className="relative grain overflow-hidden bg-[#0b0b0b] text-white pt-40 pb-20 md:pt-52 md:pb-28">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 85% 0%, rgba(212,175,55,0.16), transparent 55%)' }}
      />
      <div className="relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="eyebrow text-[#D4AF37] mb-6"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.21, 1, 0.36, 1] }}
          className="display-lg max-w-5xl"
          style={{ fontSize: 'clamp(2.4rem, 7vw, 6.5rem)' }}
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-white/65"
          >
            {intro}
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default PageHeader;
