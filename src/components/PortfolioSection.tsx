'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_CATEGORIES } from '@/data/home';
import { ArchitecturalArtwork } from '@/components/BrandArtwork';

export function PortfolioSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeCard = PORTFOLIO_CATEGORIES[activeIdx];

  return (
    <section className="sv-contour-bg py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#B91C1C]">
            OUR PORTFOLIO
          </span>
          <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Masterpieces in Every Category
          </h2>
        </motion.div>

        {/* Desktop: 3 equal-width cards side-by-side */}
        <div className="mt-12 hidden gap-8 md:grid md:grid-cols-3">
          {PORTFOLIO_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group flex flex-col items-center text-center"
            >
              <div className="w-full overflow-hidden rounded-xl shadow-md transition-shadow duration-300 group-hover:shadow-2xl">
                <ArchitecturalArtwork
                  variant={cat.variant}
                  className="h-64 w-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-5 text-sm font-extrabold uppercase tracking-[0.18em] text-[#B91C1C]">
                {cat.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-gray-600">
                {cat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mobile: Interactive overlapping tilted stacked-card fan */}
        <div className="mt-10 md:hidden">
          <div className="relative mx-auto h-72 w-72">
            {PORTFOLIO_CATEGORIES.map((cat, idx) => {
              const offset = (idx - activeIdx + 3) % 3;
              const transforms = [
                { x: 0, y: 0, rotate: 0, scale: 1, zIndex: 30, opacity: 1 },
                { x: 16, y: 8, rotate: 3, scale: 0.95, zIndex: 20, opacity: 0.85 },
                { x: -16, y: 12, rotate: -3, scale: 0.9, zIndex: 10, opacity: 0.7 },
              ][offset];

              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveIdx((idx + 1) % 3)}
                  aria-label={`View ${cat.title}`}
                  animate={transforms}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className="absolute inset-0 overflow-hidden rounded-2xl border-2 border-white shadow-xl"
                >
                  <ArchitecturalArtwork variant={cat.variant} className="h-full w-full" />
                </motion.button>
              );
            })}
          </div>

          <div className="mt-6 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCard.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#B91C1C]">
                  {activeCard.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-gray-600">
                  {activeCard.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 flex justify-center gap-2">
              {PORTFOLIO_CATEGORIES.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Select ${c.title}`}
                  className={`h-2 rounded-full transition-all ${
                    activeIdx === idx ? 'w-6 bg-[#B91C1C]' : 'w-2 bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
