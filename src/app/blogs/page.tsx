import React from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blogs';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ArchitecturalArtwork } from '@/components/BrandArtwork';

export default function BlogsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-[#0A0A0A] py-16 text-white">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#C99738]">
              REAL ESTATE BLOGS &amp; INSIGHTS
            </span>
            <h1 className="mt-3 font-serif text-3xl font-bold uppercase tracking-wider sm:text-5xl">
              Latest Articles &amp; Insights
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-300 sm:text-base">
              Market analysis, RERA &amp; HMDA legal checklists, and Hyderabad corridor
              investment guides.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {BLOG_POSTS.map((post, idx) => (
              <article
                key={post.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-48 overflow-hidden">
                  <ArchitecturalArtwork
                    variant={idx === 0 ? 'ananta' : idx === 1 ? 'plots' : 'villas'}
                    className="h-full w-full"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-gray-800">
                    <Calendar className="h-3.5 w-3.5 text-[#B91C1C]" />
                    {post.publishedAt}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                      {post.category} • {post.readTime}
                    </span>
                    <h2 className="mt-2 font-sans text-lg font-bold text-gray-900">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">{post.excerpt}</p>
                  </div>
                  <div className="mt-5 pt-2">
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B91C1C] hover:underline"
                    >
                      Read Article
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
