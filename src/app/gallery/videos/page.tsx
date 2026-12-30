'use client';

import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { VIDEO_GALLERY_ITEMS } from '@/data/home';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ArchitecturalArtwork } from '@/components/BrandArtwork';

export default function VideoGalleryPage() {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-[#0A0A0A] py-16 text-white">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#C99738]">
              GALLERY
            </span>
            <h1 className="mt-3 font-serif text-3xl font-bold uppercase tracking-wider sm:text-5xl">
              Sri Vaarahi Videos
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-300 sm:text-base">
              Explore project walkthroughs, corridor growth briefings, and gated
              community tours.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {VIDEO_GALLERY_ITEMS.map((vid, idx) => (
              <div
                key={vid.id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs"
              >
                <div className="relative aspect-video bg-gray-900">
                  {playingId === vid.id ? (
                    <iframe
                      className="h-full w-full"
                      src={`https://www.youtube.com/embed/${vid.youtubeId}?autoplay=1&rel=0`}
                      title={vid.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <>
                      <ArchitecturalArtwork
                        variant={idx === 1 ? 'anvaya' : 'ananta'}
                        className="h-full w-full opacity-90"
                      />
                      <button
                        type="button"
                        onClick={() => setPlayingId(vid.id)}
                        aria-label={`Play ${vid.title}`}
                        className="absolute inset-0 flex items-center justify-center bg-black/40 transition hover:bg-black/25"
                      >
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#B91C1C] text-white shadow-xl">
                          <Play className="ml-0.5 h-6 w-6 fill-current" />
                        </span>
                      </button>
                    </>
                  )}
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#B91C1C]">
                    {vid.category} • {vid.duration}
                  </span>
                  <h2 className="mt-1.5 font-sans text-base font-bold text-gray-900">
                    {vid.title}
                  </h2>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
