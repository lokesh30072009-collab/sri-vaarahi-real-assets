import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function TermsAndConditionsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-[#0A0A0A] py-14 text-white">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="font-serif text-3xl font-bold uppercase tracking-wider sm:text-4xl">
              Terms &amp; Conditions
            </h1>
          </div>
        </section>

        <section className="mx-auto max-w-4xl space-y-6 px-4 py-14 text-sm leading-relaxed text-gray-700 sm:px-6 lg:px-8">
          <div>
            <h2 className="font-sans text-lg font-bold text-gray-900">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing this website, you agree to be bound by these Terms &amp;
              Conditions and applicable real estate regulations in Telangana, India.
            </p>
          </div>
          <div>
            <h2 className="font-sans text-lg font-bold text-gray-900">
              2. User Responsibilities
            </h2>
            <p className="mt-2">
              Information provided on project pages is for general guidance. Final
              specifications, pricing, and plot availability are governed by formal
              allotment and sale agreements.
            </p>
          </div>
          <div>
            <h2 className="font-sans text-lg font-bold text-gray-900">
              3. Intellectual Property
            </h2>
            <p className="mt-2">
              All brand marks, layouts, and copy displayed on this site are protected
              and may not be reproduced without prior written permission.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
