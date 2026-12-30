import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { InquiryForm } from '@/components/InquiryForm';
import { OFFICE_ADDRESS, OFFICE_MAPS_URL } from '@/data/navigation';

export default function ContactUsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-[#0A0A0A] py-16 text-white">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#C99738]">
              CONTACT US
            </span>
            <h1 className="mt-3 font-serif text-3xl font-bold uppercase tracking-wider sm:text-5xl">
              If You Have Any Query, Feel Free To Contact Us
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-300 sm:text-base">
              Connect with our advisory team for site visits, legal documentation, and
              investment guidance across Hyderabad.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <InquiryForm heading="Real Estate Inquiry & Site Visit" />
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-7">
                <h2 className="font-sans text-xl font-bold text-gray-900">
                  Corporate Office
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-gray-700">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]" />
                    <a
                      href={OFFICE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#B91C1C]"
                    >
                      {OFFICE_ADDRESS}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-[#B91C1C]" />
                    <a href="mailto:sales@srivaarahi.in" className="hover:text-[#B91C1C]">
                      sales@srivaarahi.in
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-[#B91C1C]" />
                    <a href="tel:+919100109919" className="hover:text-[#B91C1C]">
                      +91 910 010 9919
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
