'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SHOWCASE_PROJECTS } from '@/data/projects';
import { ArchitecturalArtwork, SriVaarahiEmblem } from '@/components/BrandArtwork';

export function ProjectsShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = SHOWCASE_PROJECTS[activeIdx];

  return (
    <section className="bg-[#0A0A0A] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center lg:text-left"
        >
          <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#C99738]">
            Our Projects
          </span>
          <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Projects That Define Our Craft
          </h2>
        </motion.div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Active Project Copy & CTA */}
          <div className="space-y-5 text-center lg:col-span-4 lg:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="inline-flex items-center gap-3">
                  <SriVaarahiEmblem size={44} />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99738]">
                    Featured Venture
                  </span>
                </div>
                <h3 className="font-serif text-3xl font-bold tracking-wide text-white sm:text-4xl">
                  {active.name}
                </h3>
                <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
                  {active.description}
                </p>
                <div className="pt-2">
                  <Link
                    href={active.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[#C99738] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#E5C171] transition hover:bg-[#C99738] hover:text-black"
                  >
                    View Project
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center: Tilted Showcase Image Card */}
          <div className="flex justify-center lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.94, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                exit={{ opacity: 0, scale: 0.94, rotate: 2 }}
                whileHover={{ rotate: 0, scale: 1.02 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-md overflow-hidden rounded-2xl border border-white/15 shadow-2xl"
              >
                <ArchitecturalArtwork variant={active.variant} className="h-72 w-full sm:h-80" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Clickable Project Thumbnails */}
          <div className="flex justify-center gap-4 lg:col-span-3 lg:flex-col">
            {SHOWCASE_PROJECTS.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`group overflow-hidden rounded-xl border text-left transition ${
                  activeIdx === idx
                    ? 'border-[#C99738] ring-2 ring-[#C99738]/40'
                    : 'border-white/15 opacity-65 hover:opacity-100'
                }`}
              >
                <div className="relative h-24 w-40 sm:w-full">
                  <ArchitecturalArtwork variant={item.variant} className="h-full w-full" />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-white">
                      {item.name}
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
