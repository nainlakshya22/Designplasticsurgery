import Link from "next/link";
import { ExternalLink, FileCheck2, Lock, ShieldCheck } from "lucide-react";
import { DOCTOR_PROFILE, VERIFICATION_TABLE } from "@/data/verification";

export function TrustAndReviewsSection() {
  return (
    <section className="border-t border-[#c5cdd9]/12 bg-[#05070b] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Verified Credentials & Transparency Column */}
          <div className="space-y-6 lg:col-span-6">
            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#d4c0a1]">
              Medical Governance &amp; Public Records
            </span>
            <h2 className="font-display text-4xl font-light text-[#f4f6f9] sm:text-5xl">
              Radical Clinical Transparency.
            </h2>
            <p className="text-sm leading-relaxed text-[#c5cdd9]">
              Every credential displayed on this platform is cross-checked against
              the Florida Department of Health (FL DOH MQA) and official clinic
              records. We never invent board certifications, awards, review scores,
              or patient outcomes.
            </p>

            <div className="glass-champagne space-y-4 rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#d4c0a1]">
                  Florida DOH Verification Summary
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Clear / Active
                </span>
              </div>
              <dl className="grid gap-3 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-[#8a95a8]">Physician Record</dt>
                  <dd className="mt-0.5 font-medium text-[#f4f6f9]">
                    {DOCTOR_PROFILE.dohLegalName}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#8a95a8]">License Number</dt>
                  <dd className="mt-0.5 font-medium text-[#9ad1e6]">
                    #{DOCTOR_PROFILE.licenseNumber} (Exp. {DOCTOR_PROFILE.licenseExpiration})
                  </dd>
                </div>
                <div>
                  <dt className="text-[#8a95a8]">Verified Board Certification</dt>
                  <dd className="mt-0.5 font-medium text-[#f4f6f9]">
                    {DOCTOR_PROFILE.boardCertification.verifiedBoard}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#8a95a8]">Hospital Privileges</dt>
                  <dd className="mt-0.5 font-medium text-[#f4f6f9]">
                    {DOCTOR_PROFILE.hospitalPrivileges[0].hospital}
                  </dd>
                </div>
              </dl>
              <Link
                href="/doctor"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9ad1e6] hover:text-white"
              >
                Inspect full credential &amp; training verification
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Section 8 — Real Reviews & Trust System */}
          <div className="space-y-6 lg:col-span-6">
            <div className="glass-obsidian flex h-full flex-col justify-between rounded-3xl p-7 sm:p-9">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#9ad1e6]">
                    Patient Reviews &amp; Trust System
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c5cdd9]/20 px-3 py-1 text-[11px] text-[#c5cdd9]">
                    <Lock className="h-3 w-3 text-[#d4c0a1]" />
                    Verified Feed Pending API
                  </span>
                </div>

                <h3 className="font-display text-3xl text-[#f4f6f9]">
                  Authentic Patient Feedback Only
                </h3>

                <p className="text-sm leading-relaxed text-[#c5cdd9]">
                  In strict accordance with our medical authenticity policy, this
                  platform does not fabricate star ratings, review counts, or patient
                  testimonials. Verified reviews are displayed exclusively via an
                  authorized Google Business Profile integration or signed patient
                  consent records.
                </p>

                <div className="rounded-2xl border border-[#c5cdd9]/15 bg-[#05070b]/80 p-4 text-xs leading-relaxed text-[#8a95a8]">
                  <p className="font-medium text-[#f4f6f9]">
                    Independent Due Diligence Guidance
                  </p>
                  <p className="mt-1">
                    Prospective patients are encouraged to review official Florida
                    Department of Health license records (#ME45837), public consumer
                    profiles (including Google Business Profile and the Better
                    Business Bureau), and ask questions directly during consultation.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#c5cdd9]/12 pt-5 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#c5cdd9]">
                  <FileCheck2 className="h-4 w-4 text-[#9ad1e6]" />
                  {VERIFICATION_TABLE.length} factual items audited
                </span>
                <Link
                  href="/about"
                  className="font-medium text-[#9ad1e6] hover:text-white"
                >
                  View Clinic Standards →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
