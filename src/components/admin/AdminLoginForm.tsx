"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, ShieldCheck } from "lucide-react";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@designplasticsurgery.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Authentication failed.");
      } else {
        router.refresh();
      }
    } catch {
      setError("Network error during sign-in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#05070b] px-6 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#9ad1e6]/25 bg-[#12161f] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#9ad1e6]/35 bg-[#05070b] p-1.5">
            <img
              src="/images/brand/dps-monogram.png"
              alt="Design Plastic Surgery Monogram"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <span className="font-mono-tech block text-[10px] uppercase tracking-[0.22em] text-[#9ad1e6]">
              Protected Staff Portal
            </span>
            <h1 className="text-lg font-semibold text-[#f4f6f9]">
              Design Plastic Surgery Command Center
            </h1>
          </div>
        </div>

        <form onSubmit={onSubmit} className="mt-7 space-y-4">
          <div>
            <label htmlFor="adm-email" className="mb-1.5 block text-xs text-[#c5cdd9]">
              Staff Email
            </label>
            <input
              id="adm-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#c5cdd9]/20 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
            />
          </div>
          <div>
            <label htmlFor="adm-pass" className="mb-1.5 block text-xs text-[#c5cdd9]">
              Password
            </label>
            <input
              id="adm-pass"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full rounded-xl border border-[#c5cdd9]/20 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-red-400/40 bg-red-950/35 p-3 text-xs text-red-200">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#9ad1e6] py-3 text-xs font-semibold uppercase tracking-wider text-[#05070b] transition hover:bg-white disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Sign In to Command Center"}
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-[#c5cdd9]/12 pt-5 text-[11px] text-[#8a95a8]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#9ad1e6]" />
            HMAC HttpOnly Session
          </span>
          <Link href="/" className="text-[#9ad1e6] hover:underline">
            Return to Public Site
          </Link>
        </div>
      </div>
    </div>
  );
}
