'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, FileCheck2, Handshake, ShieldCheck, Users } from 'lucide-react';
import { ADVANTAGES } from '@/data/home';

const ICONS = [Compass, ShieldCheck, FileCheck2, Handshake, Award, Users];

export function AdvantageSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#B91C1C]">
            THE SRI VAARAHI ADVANTAGE
          </span>
          <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Why Serious Buyers Choose Us
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 shadow-xs transition-colors duration-300 hover:border-[#C99738] hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDF2F2] text-[#B91C1C] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="font-serif text-4xl font-bold text-gray-200 transition-colors group-hover:text-[#C99738]/40">
                    {item.num}
                  </span>
                </div>

                <h3 className="mt-5 font-sans text-lg font-bold text-gray-900">
                  {item.title}
                </h3>

                {/* Visible by default on mobile; smooth hover-expand on desktop */}
                <p className="mt-2.5 text-sm leading-relaxed text-gray-600 lg:max-h-0 lg:overflow-hidden lg:opacity-0 lg:transition-all lg:duration-300 lg:group-hover:max-h-40 lg:group-hover:opacity-100">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
