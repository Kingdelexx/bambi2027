"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Lock } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { WEDDING_INFO } from "@/lib/constants/wedding";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const configured = isSupabaseConfigured();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured || loading) return;

    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(authError.message);
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Unable to sign in right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7EFE8] px-5 py-12">
      <div className="paper-surface w-full max-w-md border border-[#D9A441]/40 p-8 shadow-md">
        <div className="text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#073D3B] text-[#FFFDF7]">
            <Lock className="h-5 w-5" />
          </div>
          <span className="mt-4 block text-[10px] uppercase tracking-[0.35em] text-[#0B5D5B]">
            {WEDDING_INFO.brand} Private Portal
          </span>
          <h1 className="mt-1 font-display text-3xl font-medium text-[#073D3B]">
            Couple Admin Sign In
          </h1>
        </div>

        {!configured ? (
          <div className="mt-6 border border-[#0B5D5B]/30 bg-[#0B5D5B]/8 p-4 text-xs leading-relaxed text-[#0B5D5B]">
            Supabase environment variables are not configured yet. Add{" "}
            <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to enable admin
            authentication.
          </div>
        ) : (
          <form onSubmit={handleLogin} className="mt-6 space-y-5">
            {error && (
              <div
                role="alert"
                className="border border-[#0B5D5B]/35 bg-[#0B5D5B]/8 px-3.5 py-2.5 text-xs text-[#0B5D5B]"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="admin-email"
                className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#233332]"
              >
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full border border-[#233332]/25 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#233332] focus:border-[#073D3B] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#233332]"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full border border-[#233332]/25 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#233332] focus:border-[#073D3B] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 bg-[#073D3B] px-6 py-3 text-xs font-medium uppercase tracking-[0.24em] text-[#FFFDF7] transition-colors hover:bg-[#0B5D5B] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>
        )}

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs uppercase tracking-[0.2em] text-[#233332]/65 hover:text-[#073D3B]"
          >
            ← Back to Invitation
          </Link>
        </div>
      </div>
    </main>
  );
}
