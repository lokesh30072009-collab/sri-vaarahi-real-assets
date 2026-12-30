import React from 'react';
import { CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { ANVAYA_VILLAS } from '@/data/projects';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ArchitecturalArtwork } from '@/components/BrandArtwork';
import { InquiryForm } from '@/components/InquiryForm';

export default function AnvayaVillasPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-[#0A0A0A] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <span className="inline-block rounded-full border border-[#C99738] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E5C171]">
                  {ANVAYA_VILLAS.approval}
                </span>
                <h1 className="font-serif text-3xl font-bold uppercase tracking-wider sm:text-5xl">
                  {ANVAYA_VILLAS.name}
                </h1>
                <p className="flex items-center gap-2 text-sm text-gray-300">
                  <MapPin className="h-4 w-4 text-[#C99738]" />
                  {ANVAYA_VILLAS.location}
                </p>
                <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
                  {ANVAYA_VILLAS.legacy}
                </p>
                <p className="text-lg font-bold text-[#E5C171]">
                  {ANVAYA_VILLAS.extent} • {ANVAYA_VILLAS.priceLabel}
                </p>
              </div>
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                  <ArchitecturalArtwork variant="anvaya" className="h-72 w-full sm:h-80" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Choose Your Villa & Price Details */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#B91C1C]">
              CHOOSE YOUR VILLA
            </span>
            <h2 className="mt-2 font-sans text-3xl font-bold text-gray-900">
              Configurations &amp; Price Details
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ANVAYA_VILLAS.villaTypes.map((v) => (
              <div
                key={v.name}
                className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition hover:border-[#C99738] hover:shadow-md"
              >
                <div>
                  <h3 className="font-serif text-xl font-bold text-gray-900">{v.name}</h3>
                  <p className="mt-2 text-xs font-semibold text-[#B91C1C]">{v.config}</p>
                  <dl className="mt-5 space-y-2 border-t border-gray-100 pt-4 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Plot Area</dt>
                      <dd className="font-semibold text-gray-900">{v.plotArea}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-500">Built-up Area</dt>
                      <dd className="font-semibold text-gray-900">{v.builtUp}</dd>
                    </div>
                  </dl>
                </div>
                <div className="mt-6 border-t border-gray-100 pt-4">
                  <p className="text-xs uppercase tracking-wider text-gray-500">Indicative Price</p>
                  <p className="font-serif text-2xl font-bold text-[#B91C1C]">{v.price}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Premium Amenities */}
          <div className="mt-14 rounded-3xl border border-gray-200 bg-gray-50 p-8">
            <h2 className="flex items-center gap-2 font-sans text-2xl font-bold text-gray-900">
              <ShieldCheck className="h-6 w-6 text-[#B91C1C]" />
              Premium Villa Community Amenities
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ANVAYA_VILLAS.amenities.map((a) => (
                <li key={a} className="flex items-center gap-2.5 text-sm font-medium text-gray-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B91C1C]" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14">
            <InquiryForm
              defaultProject="ANVAYA ICON CITY VILLAS"
              heading="Book a Private Tour of Anvaya Icon City Villas"
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
