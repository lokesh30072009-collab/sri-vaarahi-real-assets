'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/BrandArtwork';
import { OPEN_PLOT_LINKS, VILLA_LINKS } from '@/data/navigation';

type DesktopMenu = 'projects' | 'gallery' | null;
type ProjectSub = 'villas' | 'plots' | null;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<DesktopMenu>(null);
  const [projectSub, setProjectSub] = useState<ProjectSub>('plots');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const [mobileVillasOpen, setMobileVillasOpen] = useState(false);
  const [mobilePlotsOpen, setMobilePlotsOpen] = useState(true);
  const [mobileGalleryOpen, setMobileGalleryOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const linkBase =
    'rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition';

  return (
    <>
      <header
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-gray-900/85 text-white backdrop-blur-md shadow-md'
            : 'bg-white/95 text-gray-900 backdrop-blur-xs border-b border-gray-100'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Sri Vaarahi Real Assets Home" className="shrink-0">
            <BrandLogo light={scrolled} />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1.5">
            <Link
              href="/"
              className={`${linkBase} ${
                pathname === '/'
                  ? 'text-[#B91C1C] bg-[#FDF2F2]'
                  : scrolled
                  ? 'text-white hover:bg-white/10'
                  : 'text-gray-800 hover:bg-[#FDF2F2] hover:text-[#B91C1C]'
              }`}
            >
              HOME
            </Link>

            <Link
              href="/aboutus"
              className={`${linkBase} ${
                pathname.startsWith('/aboutus')
                  ? 'text-[#B91C1C] bg-[#FDF2F2]'
                  : scrolled
                  ? 'text-white hover:bg-white/10'
                  : 'text-gray-800 hover:bg-[#FDF2F2] hover:text-[#B91C1C]'
              }`}
            >
              ABOUT US
            </Link>

            {/* PROJECTS Cascading Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((prev) => (prev === 'projects' ? null : 'projects'))
                }
                aria-expanded={openMenu === 'projects'}
                className={`${linkBase} inline-flex items-center gap-1 ${
                  openMenu === 'projects'
                    ? 'bg-[#B91C1C] text-white'
                    : scrolled
                    ? 'text-white hover:bg-white/10'
                    : 'text-gray-800 hover:bg-[#FDF2F2] hover:text-[#B91C1C]'
                }`}
              >
                PROJECTS
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openMenu === 'projects' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openMenu === 'projects' && (
                <div className="absolute left-0 top-full mt-3 flex rounded-2xl border border-gray-100 bg-white p-2 text-gray-900 shadow-2xl">
                  {/* Level 1 Categories */}
                  <div className="w-44 space-y-1 border-r border-gray-100 pr-2">
                    <button
                      type="button"
                      onMouseEnter={() => setProjectSub('villas')}
                      onClick={() => setProjectSub('villas')}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-bold uppercase tracking-wider transition ${
                        projectSub === 'villas'
                          ? 'bg-[#FDF2F2] text-[#B91C1C]'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span>VILLAS</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onMouseEnter={() => setProjectSub('plots')}
                      onClick={() => setProjectSub('plots')}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-bold uppercase tracking-wider transition ${
                        projectSub === 'plots'
                          ? 'bg-[#FDF2F2] text-[#B91C1C]'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span>OPEN PLOTS</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Level 2 Cascaded Items */}
                  <div className="w-56 pl-2 space-y-1">
                    {projectSub === 'villas'
                      ? VILLA_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpenMenu(null)}
                            className="block rounded-xl px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-800 transition hover:bg-[#B91C1C] hover:text-white"
                          >
                            {item.label}
                          </Link>
                        ))
                      : OPEN_PLOT_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpenMenu(null)}
                            className="block rounded-xl px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-800 transition hover:bg-[#B91C1C] hover:text-white"
                          >
                            {item.label}
                          </Link>
                        ))}
                  </div>
                </div>
              )}
            </div>

            {/* GALLERY Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((prev) => (prev === 'gallery' ? null : 'gallery'))
                }
                aria-expanded={openMenu === 'gallery'}
                className={`${linkBase} inline-flex items-center gap-1 ${
                  openMenu === 'gallery'
                    ? 'bg-[#B91C1C] text-white'
                    : scrolled
                    ? 'text-white hover:bg-white/10'
                    : 'text-gray-800 hover:bg-[#FDF2F2] hover:text-[#B91C1C]'
                }`}
              >
                GALLERY
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openMenu === 'gallery' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openMenu === 'gallery' && (
                <div className="absolute left-0 top-full mt-3 w-44 rounded-2xl border border-gray-100 bg-white p-2 text-gray-900 shadow-2xl">
                  <Link
                    href="/gallery/videos"
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-xl px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-800 transition hover:bg-[#B91C1C] hover:text-white"
                  >
                    VIDEOS
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/blogs"
              className={`${linkBase} ${
                pathname.startsWith('/blogs')
                  ? 'text-[#B91C1C] bg-[#FDF2F2]'
                  : scrolled
                  ? 'text-white hover:bg-white/10'
                  : 'text-gray-800 hover:bg-[#FDF2F2] hover:text-[#B91C1C]'
              }`}
            >
              BLOGS
            </Link>

            <Link
              href="/contactus"
              className={`${linkBase} ${
                pathname.startsWith('/contactus')
                  ? 'text-[#B91C1C] bg-[#FDF2F2]'
                  : scrolled
                  ? 'text-white hover:bg-white/10'
                  : 'text-gray-800 hover:bg-[#FDF2F2] hover:text-[#B91C1C]'
              }`}
            >
              CONTACT US
            </Link>

            <Link
              href="/login"
              className="ml-2 rounded-full bg-[#B91C1C] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#991B1B]"
            >
              ASSOCIATE LOGIN
            </Link>
          </nav>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className={`inline-flex lg:hidden items-center justify-center rounded-lg p-2 transition ${
              scrolled ? 'text-white hover:bg-white/10' : 'text-gray-900 hover:bg-gray-100'
            }`}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Floating Translucent Card Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-3 top-22 z-50 max-h-[calc(100vh-6.5rem)] overflow-y-auto rounded-2xl border border-gray-200 bg-white/95 p-4 text-gray-900 shadow-2xl backdrop-blur-md lg:hidden">
          <div className="divide-y divide-gray-100 text-xs font-bold uppercase tracking-wider">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block py-3.5 text-gray-900 hover:text-[#B91C1C]"
            >
              HOME
            </Link>
            <Link
              href="/aboutus"
              onClick={() => setMobileOpen(false)}
              className="block py-3.5 text-gray-900 hover:text-[#B91C1C]"
            >
              ABOUT US
            </Link>

            {/* Mobile Accordion: PROJECTS */}
            <div className="py-2">
              <button
                type="button"
                onClick={() => setMobileProjectsOpen((p) => !p)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 ${
                  mobileProjectsOpen ? 'bg-[#B91C1C] text-white' : 'text-gray-900'
                }`}
              >
                <span>PROJECTS</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileProjectsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileProjectsOpen && (
                <div className="mt-2 ml-3 space-y-2 border-l-2 border-[#B91C1C] pl-3">
                  <div>
                    <button
                      type="button"
                      onClick={() => setMobileVillasOpen((v) => !v)}
                      className="flex w-full items-center justify-between py-2 text-gray-800"
                    >
                      <span>VILLAS</span>
                      <ChevronRight
                        className={`h-3.5 w-3.5 transition-transform ${
                          mobileVillasOpen ? 'rotate-90 text-[#B91C1C]' : ''
                        }`}
                      />
                    </button>
                    {mobileVillasOpen && (
                      <div className="ml-2 space-y-1 border-l-2 border-[#B91C1C]/50 pl-3">
                        {VILLA_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1.5 text-gray-700 hover:text-[#B91C1C]"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setMobilePlotsOpen((p) => !p)}
                      className="flex w-full items-center justify-between py-2 text-gray-800"
                    >
                      <span>OPEN PLOTS</span>
                      <ChevronRight
                        className={`h-3.5 w-3.5 transition-transform ${
                          mobilePlotsOpen ? 'rotate-90 text-[#B91C1C]' : ''
                        }`}
                      />
                    </button>
                    {mobilePlotsOpen && (
                      <div className="ml-2 space-y-1 border-l-2 border-[#B91C1C]/50 pl-3">
                        {OPEN_PLOT_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1.5 text-gray-700 hover:text-[#B91C1C]"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Accordion: GALLERY */}
            <div className="py-2">
              <button
                type="button"
                onClick={() => setMobileGalleryOpen((g) => !g)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 ${
                  mobileGalleryOpen ? 'bg-[#B91C1C] text-white' : 'text-gray-900'
                }`}
              >
                <span>GALLERY</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileGalleryOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileGalleryOpen && (
                <div className="mt-2 ml-3 border-l-2 border-[#B91C1C] pl-3">
                  <Link
                    href="/gallery/videos"
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-gray-700 hover:text-[#B91C1C]"
                  >
                    VIDEOS
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/blogs"
              onClick={() => setMobileOpen(false)}
              className="block py-3.5 text-gray-900 hover:text-[#B91C1C]"
            >
              BLOGS
            </Link>
            <Link
              href="/contactus"
              onClick={() => setMobileOpen(false)}
              className="block py-3.5 text-gray-900 hover:text-[#B91C1C]"
            >
              CONTACT US
            </Link>
          </div>

          <Link
            href="/login"
            onClick={() => setMobileOpen(false)}
            className="mt-4 block w-full rounded-xl bg-[#B91C1C] py-3 text-center text-xs font-bold uppercase tracking-wider text-white"
          >
            ASSOCIATE LOGIN
          </Link>
        </div>
      )}
    </>
  );
}
