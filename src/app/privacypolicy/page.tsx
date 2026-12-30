import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="bg-[#0A0A0A] py-14 text-white">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="font-serif text-3xl font-bold uppercase tracking-wider sm:text-4xl">
              Privacy Policy
            </h1>
          </div>
        </section>

        <section className="mx-auto max-w-4xl space-y-6 px-4 py-14 text-sm leading-relaxed text-gray-700 sm:px-6 lg:px-8">
          <div>
            <h2 className="font-sans text-lg font-bold text-gray-900">
              1. Information Collection &amp; Usage
            </h2>
            <p className="mt-2">
              Contact details submitted through our inquiry forms (name, phone number,
              email, and project preference) are used strictly to schedule site visits and
              provide requested project documentation.
            </p>
          </div>
          <div>
            <h2 className="font-sans text-lg font-bold text-gray-900">
              2. Data Security &amp; RERA Compliance
            </h2>
            <p className="mt-2">
              We do not sell or rent client contact data to third parties. All property
              transactions follow applicable TG RERA disclosure guidelines.
            </p>
          </div>
          <div>
            <h2 className="font-sans text-lg font-bold text-gray-900">
              3. Grievance Redressal
            </h2>
            <p className="mt-2">
              For any privacy questions or data removal requests, email{' '}
              <a href="mailto:sales@srivaarahi.in" className="font-semibold text-[#B91C1C]">
                sales@srivaarahi.in
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
