'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, LogIn } from 'lucide-react';
import { getSupabaseBrowserClient } from '@/lib/supabase';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function AssociateLoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('');
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setStatus(
        'Supabase environment variables (NEXT_PUBLIC_SUPABASE_URL / ANON_KEY) are not configured yet.'
      );
      return;
    }

    setLoading(true);
    try {
      const { error } =
        mode === 'signin'
          ? await supabase.auth.signInWithPassword({ email, password })
          : await supabase.auth.signUp({ email, password });

      if (error) {
        setStatus(error.message);
      } else if (mode === 'signup') {
        setStatus('Account created! Check your email to confirm, then sign in.');
      } else {
        router.push('/dashboard');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 pt-28 pb-16">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-lg">
          <div className="text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FDF2F2] text-[#B91C1C]">
              <Lock className="h-5 w-5" />
            </span>
            <h1 className="mt-4 font-serif text-2xl font-bold text-gray-900">
              {mode === 'signin' ? 'Associate Portal Login' : 'Create Associate Account'}
            </h1>
            <p className="mt-1 text-xs text-gray-500">
              Authenticated via Supabase Auth
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="associate@srivaarahi.in"
                className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-[#B91C1C] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-[#B91C1C] focus:outline-none"
              />
            </div>

            {status && (
              <p className="rounded-lg bg-[#FDF2F2] p-3 text-xs font-medium text-[#B91C1C]">
                {status}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B91C1C] py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#991B1B] disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" />
              {loading
                ? 'Please wait...'
                : mode === 'signin'
                ? 'Sign In'
                : 'Sign Up'}
            </button>
          </form>

          <div className="mt-5 text-center text-xs text-gray-600">
            {mode === 'signin' ? (
              <button
                type="button"
                onClick={() => setMode('signup')}
                className="font-semibold text-[#B91C1C] hover:underline"
              >
                New associate? Create an account
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMode('signin')}
                className="font-semibold text-[#B91C1C] hover:underline"
              >
                Already registered? Sign in
              </button>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
