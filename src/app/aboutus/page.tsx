import React from 'react';
import { Award, CheckCircle2, Eye, Target } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SriVaarahiEmblem } from '@/components/BrandArtwork';

export default function AboutUsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-[#0A0A0A] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#C99738]">
              ABOUT SRI VAARAHI REAL ASSETS
            </span>
            <h1 className="mt-3 font-serif text-3xl font-bold uppercase tracking-wider sm:text-5xl">
              Building Trust Across Generations
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
              With over 15 years of dedicated real estate experience in Hyderabad, Sri
              Vaarahi Real Assets specializes in HMDA, DTCP, FCDA &amp; TG RERA approved
              open plots, luxury villas, and gated communities.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 p-8 shadow-xs">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDF2F2] text-[#B91C1C]">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="font-sans text-2xl font-bold text-gray-900">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                To be Hyderabad’s most trusted real estate partner by delivering legally
                verified, high-appreciation land and luxury living spaces rooted in
                honesty and long-term customer value.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 p-8 shadow-xs">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDF2F2] text-[#C99738]">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="font-sans text-2xl font-bold text-gray-900">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                To guide every family and investor with transparent documentation,
                clear-title properties, and end-to-end support from site visit through
                spot registration.
              </p>
            </div>
          </div>

          {/* Leadership Profile */}
          <div className="mt-14 grid items-center gap-8 rounded-3xl border border-[#C99738]/30 bg-[#FDF2F2]/40 p-8 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-4">
              <div className="flex h-44 w-44 items-center justify-center rounded-full border-4 border-[#C99738] bg-white shadow-lg">
                <SriVaarahiEmblem size={110} />
              </div>
            </div>
            <div className="space-y-4 lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B91C1C] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                <Award className="h-3.5 w-3.5" />
                Leadership
              </span>
              <h2 className="font-serif text-2xl font-bold text-gray-900 sm:text-3xl">
                Mr. K. Ravenddra Rana (Ravindra Katravath)
              </h2>
              <p className="text-xs font-bold uppercase tracking-widest text-[#C99738]">
                Founder &amp; Managing Director
              </p>
              <p className="text-sm leading-relaxed text-gray-700">
                Known across Hyderabad’s real estate community for factual, no-hype
                guidance and unwavering integrity, he has helped 1,500+ families secure
                clear-title plots and luxury residences along key growth corridors.
              </p>
              <ul className="grid gap-2 pt-2 sm:grid-cols-2">
                {[
                  '15+ Years Industry Leadership',
                  '1,500+ Happy Families Served',
                  '10+ Completed Developments',
                  '100% Clear-Title Track Record',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2 text-xs font-semibold text-gray-800">
                    <CheckCircle2 className="h-4 w-4 text-[#B91C1C]" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
