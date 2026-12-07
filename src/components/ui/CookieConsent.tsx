"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

const CONSENT_KEY = "dps_cookie_consent_v1";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(false);
    }
  }, []);

  const choose = (choice: "essential" | "analytics") => {
    try {
      window.localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({ choice, timestamp: new Date().toISOString() })
      );
    } catch {
      // Ignore storage failures
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Privacy and cookie preferences"
      className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-2xl rounded-2xl border border-[#c5cdd9]/20 bg-[#080d17]/95 p-4 shadow-2xl backdrop-blur-xl sm:left-6 sm:right-auto"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#9ad1e6]" />
          <p className="text-xs leading-relaxed text-[#c5cdd9]">
            We use strictly necessary session cookies and optional privacy-respecting
            analytics to improve your experience. No medical records are stored in
            browser cookies. Read our{" "}
            <Link
              href="/privacy-policy"
              className="text-[#9ad1e6] underline underline-offset-4 hover:text-white"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => choose("essential")}
            className="rounded-full border border-[#c5cdd9]/25 px-3.5 py-1.5 text-xs font-medium text-[#c5cdd9] transition hover:border-[#c5cdd9]/60 hover:text-white"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => choose("analytics")}
            className="rounded-full bg-[#9ad1e6] px-4 py-1.5 text-xs font-semibold text-[#05070b] transition hover:bg-white"
          >
            Accept All
          </button>
        </div>
      </div>
    </aside>
  );
}
