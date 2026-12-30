import React from 'react';
import { notFound } from 'next/navigation';
import { CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { PROJECTS_DATA } from '@/data/projects';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ArchitecturalArtwork } from '@/components/BrandArtwork';
import { InquiryForm } from '@/components/InquiryForm';

export function generateStaticParams() {
  return PROJECTS_DATA.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-[#0A0A0A] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <span className="inline-block rounded-full border border-[#C99738] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E5C171]">
                  {project.approval}
                </span>
                <h1 className="font-serif text-3xl font-bold uppercase tracking-wider sm:text-5xl">
                  {project.name}
                </h1>
                <p className="text-xs font-bold uppercase tracking-widest text-[#C99738]">
                  {project.subtitle}
                </p>
                <p className="flex items-center gap-2 text-sm text-gray-300">
                  <MapPin className="h-4 w-4 text-[#C99738]" />
                  {project.location}
                </p>
                <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
                  {project.shortDesc}
                </p>
                <p className="text-base font-bold text-[#E5C171]">
                  {project.extent} • {project.priceLabel}
                </p>
              </div>
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                  <ArchitecturalArtwork variant={project.variant} className="h-72 w-full sm:h-80" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 p-7 shadow-xs">
              <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-gray-900">
                <ShieldCheck className="h-5 w-5 text-[#B91C1C]" />
                Project Highlights
              </h2>
              <ul className="mt-5 space-y-3">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-200 p-7 shadow-xs">
              <h2 className="flex items-center gap-2 font-sans text-xl font-bold text-gray-900">
                <MapPin className="h-5 w-5 text-[#C99738]" />
                Location Highlights
              </h2>
              <ul className="mt-5 space-y-3">
                {project.locationHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C99738]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-gray-50 p-8">
            <h2 className="font-sans text-xl font-bold text-gray-900">
              Curated Project Amenities
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.amenities.map((a) => (
                <li key={a} className="flex items-center gap-2 text-sm font-medium text-gray-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B91C1C]" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>

          <InquiryForm
            defaultProject={project.name}
            heading={`Enquire About ${project.name}`}
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}
