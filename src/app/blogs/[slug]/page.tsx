import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blogs';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-[#0A0A0A] py-16 text-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C171] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blogs
            </Link>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-300">
              <span className="rounded-full bg-[#B91C1C] px-3 py-1 font-bold text-white">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#C99738]" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#C99738]" />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-[#C99738]" />
                {post.author}
              </span>
            </div>
            <h1 className="mt-4 font-serif text-3xl font-bold sm:text-5xl">
              {post.title}
            </h1>
          </div>
        </section>

        <article className="mx-auto max-w-4xl space-y-6 px-4 py-14 text-base leading-relaxed text-gray-700 sm:px-6 sm:text-lg lg:px-8">
          {post.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </article>
      </main>
      <Footer />
    </div>
  );
}
