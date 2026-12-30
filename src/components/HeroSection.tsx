'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HERO_PHRASES } from '@/data/home';
import { HeroGateIllustration } from '@/components/BrandArtwork';

const HEADLINE_WORDS = [
  { text: 'CRAFTING', gold: false },
  { text: 'LEGACIES', gold: false },
  { text: 'IN', gold: true },
  { text: 'REAL', gold: true },
  { text: 'ESTATE', gold: true },
];

export function HeroSection() {
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % HERO_PHRASES.length);
    }, 3600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden bg-white pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Word-by-word staggered editorial serif reveal */}
        <h1 className="font-serif text-3xl font-bold uppercase tracking-[0.14em] leading-tight sm:text-5xl lg:text-6xl">
          {HEADLINE_WORDS.map((word, idx) => (
            <motion.span
              key={word.text}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block mr-[0.28em] last:mr-0 ${
                word.gold ? 'text-[#C99738]' : 'text-gray-900'
              }`}
            >
              {word.text}
            </motion.span>
          ))}
        </h1>

        {/* Smooth cycling gold subheadline */}
        <div className="mt-4 flex min-h-7 items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.h3
              key={phraseIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-xs font-semibold uppercase tracking-[0.26em] text-[#C99738] sm:text-base"
            >
              {HERO_PHRASES[phraseIdx]}
            </motion.h3>
          </AnimatePresence>
        </div>
      </div>

      {/* Full-Width Architectural Entrance Gate Artwork (zero CTA buttons) */}
      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 w-full overflow-hidden"
      >
        <HeroGateIllustration className="h-[340px] w-full sm:h-[440px] lg:h-[500px]" />
      </motion.div>
    </section>
  );
}
