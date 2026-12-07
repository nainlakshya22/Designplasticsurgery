"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import { CLINIC_INFO } from "@/data/verification";

const NAV_LINKS = [
  { href: "/procedures", label: "Procedures" },
  { href: "/doctor", label: "Meet the Doctor" },
  { href: "/patient-journey", label: "Patient Journey" },
  { href: "/before-and-after", label: "Before & After" },
  { href: "/about", label: "Clinic" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#c5cdd9]/12 bg-[#05070b]/82 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d4c0a1]/35 bg-[#0a1120] p-1.5 transition group-hover:border-[#9ad1e6]">
            <img
              src="/images/brand/dps-monogram.png"
              alt="Design Plastic Surgery Monogram"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <span className="font-display block text-lg tracking-[0.12em] text-[#f4f6f9]">
              DESIGN
            </span>
            <span className="font-mono-tech block text-[9px] uppercase tracking-[0.24em] text-[#9ad1e6]">
              Plastic Surgery • Miami
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-medium tracking-wider transition ${
                  active
                    ? "text-[#9ad1e6]"
                    : "text-[#c5cdd9] hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={CLINIC_INFO.phones[0].href}
            className="inline-flex items-center gap-1.5 text-xs text-[#c5cdd9] hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 text-[#9ad1e6]" />
            {CLINIC_INFO.phones[0].number}
          </a>
          <Link
            href="/consultation"
            className="rounded-full bg-[#f4f6f9] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#05070b] transition hover:bg-[#9ad1e6]"
          >
            Book Consultation
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="rounded-full border border-[#c5cdd9]/20 p-2.5 text-[#f4f6f9] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#c5cdd9]/12 bg-[#070b14] px-6 py-6 lg:hidden">
          <nav className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#c5cdd9] hover:text-[#9ad1e6]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/gallery"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[#c5cdd9] hover:text-[#9ad1e6]"
            >
              Gallery &amp; Visual Archive
            </Link>
            <div className="pt-3">
              <Link
                href="/consultation"
                onClick={() => setMobileOpen(false)}
                className="block w-full rounded-full bg-[#9ad1e6] py-3 text-center text-xs font-semibold text-[#05070b]"
              >
                Request a Consultation
              </Link>
            </div>
            <div className="flex items-center gap-2 pt-2 text-xs text-[#8a95a8]">
              <ShieldCheck className="h-4 w-4 text-[#d4c0a1]" />
              <span>FL DOH License #ME45837 Verified</span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
