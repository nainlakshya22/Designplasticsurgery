import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, MapPin, Phone, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { CLINIC_INFO, DOCTOR_PROFILE, VERIFICATION_TABLE } from "@/data/verification";

export const metadata: Metadata = {
  title: "About the Clinic",
  description:
    "About Design Plastic Surgery in Miami, FL (5733 NW 7th St). Explore clinic standards, verified contact details, and public governance records.",
};

export default function AboutClinicPage() {
  return (
    <>
      <PageHero
        kicker="Design Plastic Surgery • Miami, FL"
        title="An Aesthetic Institution Built on Clarity & Precision."
        subtitle="Located in Miami, Design Plastic Surgery combines personalized surgical care with radical transparency regarding clinical licensing, procedural expectations, and patient safety."
        badge="5733 NW 7th St, Miami, FL 33126"
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-6 lg:px-10">
          {/* Visual Showcase Strip: Brand Monogram + Surgeon + Surgical Precision */}
          <div className="grid gap-6 md:grid-cols-3">
            <div className="glass-obsidian flex flex-col items-center justify-center rounded-3xl p-8 text-center">
              <img
                src="/images/brand/dps-lockup.png"
                alt="Design Plastic Surgery Official Monogram & Wordmark"
                className="h-44 w-auto object-contain"
              />
              <span className="font-mono-tech mt-4 text-[10px] uppercase tracking-[0.2em] text-[#d4c0a1]">
                Official Brand Identity
              </span>
            </div>
            <div className="glass-obsidian relative overflow-hidden rounded-3xl">
              <img
                src={DOCTOR_PROFILE.portraitUrl}
                alt={DOCTOR_PROFILE.displayName}
                className="h-72 w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070b] via-[#05070b]/75 to-transparent p-5">
                <p className="font-display text-xl text-[#f4f6f9]">
                  {DOCTOR_PROFILE.displayName}
                </p>
                <p className="font-mono-tech text-[10px] text-[#9ad1e6]">
                  FL DOH #{DOCTOR_PROFILE.licenseNumber} • ABS Certified
                </p>
              </div>
            </div>
            <div className="glass-obsidian relative overflow-hidden rounded-3xl">
              <img
                src="/images/clinic/or-surgical-precision.webp"
                alt="Surgical Care Environment"
                className="h-72 w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070b] via-[#05070b]/75 to-transparent p-5">
                <p className="font-display text-xl text-[#f4f6f9]">
                  Clinical Care Standards
                </p>
                <p className="font-mono-tech text-[10px] text-[#d4c0a1]">
                  Illustrative Surgical Care Media
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="glass-obsidian rounded-3xl p-7">
              <Building2 className="h-6 w-6 text-[#9ad1e6]" />
              <h2 className="font-display mt-4 text-2xl text-[#f4f6f9]">
                Miami Clinical Practice
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#c5cdd9]">
                Serving South Florida and visiting patients from 5733 NW 7th St,
                Miami, FL 33126, our focus spans body contouring, breast surgery,
                and facial aesthetic procedures tailored to individual anatomy.
              </p>
            </div>
            <div className="glass-obsidian rounded-3xl p-7">
              <ShieldCheck className="h-6 w-6 text-[#d4c0a1]" />
              <h2 className="font-display mt-4 text-2xl text-[#f4f6f9]">
                Strict Non-Exaggeration Policy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#c5cdd9]">
                We never present stock photography as clinic patients, never claim
                unverified awards or board certifications, and never promise uniform
                surgical results.
              </p>
            </div>
            <div className="glass-obsidian rounded-3xl p-7">
              <MapPin className="h-6 w-6 text-[#9ad1e6]" />
              <h2 className="font-display mt-4 text-2xl text-[#f4f6f9]">
                Verified Clinic Contacts
              </h2>
              <div className="mt-3 space-y-2 text-sm text-[#c5cdd9]">
                <p>{CLINIC_INFO.address.formatted}</p>
                <p>Primary: {CLINIC_INFO.phones[0].number}</p>
                <p>Secondary: {CLINIC_INFO.phones[1].number}</p>
                <p>Email: {CLINIC_INFO.email}</p>
              </div>
            </div>
          </div>

          {/* Public Verification Audit Summary */}
          <div className="glass-obsidian overflow-hidden rounded-3xl">
            <div className="border-b border-[#c5cdd9]/15 px-6 py-5 sm:px-8">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#9ad1e6]">
                Public Transparency Ledger
              </span>
              <h2 className="font-display mt-1 text-3xl text-[#f4f6f9]">
                Clinic Fact &amp; Credential Audit
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#c5cdd9]/15 bg-[#080d17] text-[11px] uppercase tracking-wider text-[#8a95a8]">
                  <tr>
                    <th className="px-6 py-3.5">Information</th>
                    <th className="px-6 py-3.5">Verified Display</th>
                    <th className="px-6 py-3.5">Required Source</th>
                    <th className="px-6 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#c5cdd9]/10 text-[#c5cdd9]">
                  {VERIFICATION_TABLE.map((row) => (
                    <tr key={row.id} className="hover:bg-white/[0.02]">
                      <td className="px-6 py-4 font-medium text-[#f4f6f9]">
                        {row.information}
                      </td>
                      <td className="px-6 py-4">{row.valueDisplayed}</td>
                      <td className="px-6 py-4 text-[#8a95a8]">{row.requiredSource}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                            row.status === "verified"
                              ? "bg-emerald-500/15 text-emerald-300"
                              : row.status === "conflict_noted"
                              ? "bg-sky-500/15 text-sky-300"
                              : "bg-amber-500/15 text-amber-300"
                          }`}
                        >
                          {row.status.replace(/_/g, " ")}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#c5cdd9]/15 bg-[#0a1120] p-8">
            <div>
              <h3 className="font-display text-2xl text-[#f4f6f9]">
                Ready to meet our Miami team?
              </h3>
              <p className="mt-1 text-sm text-[#8a95a8]">
                {CLINIC_INFO.hoursStatus}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={CLINIC_INFO.phones[0].href}
                className="inline-flex items-center gap-2 rounded-full border border-[#c5cdd9]/25 px-5 py-2.5 text-xs font-medium text-[#f4f6f9] hover:border-[#9ad1e6]"
              >
                <Phone className="h-3.5 w-3.5 text-[#9ad1e6]" />
                {CLINIC_INFO.phones[0].number}
              </a>
              <Link
                href="/consultation"
                className="inline-flex items-center gap-2 rounded-full bg-[#9ad1e6] px-6 py-2.5 text-xs font-semibold text-[#05070b] hover:bg-white"
              >
                Request Consultation
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
