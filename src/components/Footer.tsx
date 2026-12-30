import React from 'react';
import Link from 'next/link';
import { Globe, Mail, MapPin, Phone, Share2, Video } from 'lucide-react';
import { BrandLogo } from '@/components/BrandArtwork';
import { OFFICE_ADDRESS, OFFICE_MAPS_URL } from '@/data/navigation';

export function Footer() {
  return (
    <footer className="border-t-2 border-[#C99738] bg-[#B91C1C] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Socials */}
          <div className="space-y-5">
            <Link href="/" aria-label="Sri Vaarahi Real Assets Home">
              <BrandLogo light />
            </Link>
            <p className="text-xs leading-relaxed text-red-100">
              Crafting legacies in real estate with HMDA, DTCP & TG RERA approved open
              plots, luxury villas, and gated communities.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                { label: 'Facebook', Icon: Share2 },
                { label: 'Instagram', Icon: Globe },
                { label: 'X', Icon: Share2 },
                { label: 'YouTube', Icon: Video },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#top"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition hover:bg-white hover:text-[#B91C1C]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#E5C171]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-red-50">
              <li>
                <Link href="/contactus" className="transition hover:text-[#E5C171]">
                  Let&apos;s Connect
                </Link>
              </li>
              <li>
                <Link href="/termsandconditions" className="transition hover:text-[#E5C171]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacypolicy" className="transition hover:text-[#E5C171]">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Office Location */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#E5C171]">
              Office Location
            </h3>
            <a
              href={OFFICE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-red-50 transition hover:text-[#E5C171]"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C171]" />
              <span>{OFFICE_ADDRESS}</span>
            </a>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#E5C171]">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-red-50">
              <li>
                <a
                  href="mailto:sales@srivaarahi.in"
                  className="inline-flex items-center gap-2.5 transition hover:text-[#E5C171]"
                >
                  <Mail className="h-4 w-4 text-[#E5C171]" />
                  <span>sales@srivaarahi.in</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919100109919"
                  className="inline-flex items-center gap-2.5 transition hover:text-[#E5C171]"
                >
                  <Phone className="h-4 w-4 text-[#E5C171]" />
                  <span>+91 910 010 9919</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Darker Burgundy Copyright Strip */}
      <div className="bg-[#7F1D1D] py-4 text-xs text-red-100">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Sri Vaarahi Real Assets. All Rights Reserved.</p>
          <p className="text-red-200">Hyderabad, Telangana • TG RERA Compliant</p>
        </div>
      </div>
    </footer>
  );
}
