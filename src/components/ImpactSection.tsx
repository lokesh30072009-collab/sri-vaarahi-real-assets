'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { IMPACT_STATS } from '@/data/home';
import { SriVaarahiEmblem } from '@/components/BrandArtwork';

export function ImpactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState<number[]>(IMPACT_STATS.map((s) => s.target));
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const duration = 900;
          const start = performance.now();

          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            setCounts(IMPACT_STATS.map((s) => Math.round(s.target * progress)));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-20 sm:py-24 border-y border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#B91C1C]">
            OUR IMPACT
          </span>
          <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Numbers That Define Us
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 items-center gap-8 lg:grid-cols-5">
          {IMPACT_STATS.slice(0, 2).map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="text-center"
            >
              <p className="font-serif text-4xl font-bold text-[#B91C1C] sm:text-5xl">
                {counts[idx].toLocaleString('en-IN')}
                {stat.suffix}
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-gray-600">
                {stat.label}
              </p>
            </motion.div>
          ))}

          {/* Centered Circular Sri Vaarahi Emblem with subtle breathing ring */}
          <div className="col-span-2 flex justify-center py-2 lg:col-span-1">
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#C99738]/40 bg-[#FDF2F2]/60 shadow-sm"
            >
              <SriVaarahiEmblem size={72} />
            </motion.div>
          </div>

          {IMPACT_STATS.slice(2, 4).map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (idx + 2) * 0.1 }}
              className="text-center"
            >
              <p className="font-serif text-4xl font-bold text-[#B91C1C] sm:text-5xl">
                {counts[idx + 2].toLocaleString('en-IN')}
                {stat.suffix}
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-gray-600">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
