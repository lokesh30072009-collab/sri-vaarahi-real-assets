'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonials';
import { SriVaarahiEmblem } from '@/components/BrandArtwork';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="sv-diagonal-stripes py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-sans text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Trusted by Families &amp; Investors
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-600 sm:text-base">
            Hear how we helped clients find the right property with transparency,
            guidance, and complete peace of mind
          </p>
        </motion.div>

        {/* Central Gold-Bordered Emblem flanked by smaller faded emblems on desktop */}
        <div className="mt-10 flex items-center justify-center gap-10">
          <div className="hidden opacity-30 sm:block">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C99738] bg-white">
              <SriVaarahiEmblem size={42} />
            </div>
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#C99738] bg-white shadow-md"
          >
            <SriVaarahiEmblem size={64} />
          </motion.div>

          <div className="hidden opacity-30 sm:block">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C99738] bg-white">
              <SriVaarahiEmblem size={42} />
            </div>
          </div>
        </div>

        {/* 5 Gold Stars */}
        <div
          className="mt-6 flex justify-center gap-1 text-[#C99738]"
          aria-label="5 out of 5 stars"
        >
          {Array.from({ length: current.rating }).map((_, idx) => (
            <Star key={idx} className="h-4 w-4 fill-current" />
          ))}
        </div>

        {/* Quote & Author with smooth crossfade */}
        <div className="min-h-[145px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-700 sm:text-lg">
                “{current.quote}”
              </blockquote>
              <div className="mt-5">
                <p className="font-sans text-base font-bold text-gray-900">{current.name}</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                  {current.location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Crimson Left Arrow & Gold Right Arrow */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <motion.button
            type="button"
            onClick={prev}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B91C1C] text-white shadow-md transition-colors hover:bg-[#991B1B]"
          >
            <ArrowLeft className="h-4 w-4" />
          </motion.button>
          <motion.button
            type="button"
            onClick={next}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C99738] text-white shadow-md transition-colors hover:bg-[#b5842a]"
          >
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
