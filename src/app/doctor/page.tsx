import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  Building,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Info,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { DOCTOR_PROFILE } from "@/data/verification";
import { getCmsSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Meet Dr. Fernando J. Lora, MD",
  description:
    "Independently verified credentials for Dr. Fernando J. Lora, MD — Florida License #ME45837, American Board of Surgery certification, training, and hospital privileges.",
};

export default async function MeetTheDoctorPage() {
  const cms = await getCmsSettings();

  return (
    <>
      <PageHero
        kicker="Verified Surgeon Profile • Florida DOH MQA"
        title={DOCTOR_PROFILE.displayName}
        subtitle={`Florida Medical Doctor License #${DOCTOR_PROFILE.licenseNumber} (${DOCTOR_PROFILE.licenseStatus}) • Practicing since ${DOCTOR_PROFILE.yearBeganPracticing}. All credentials below reflect independently verified state & board records.`}
        badge="ABS Board Certified • General Surgery"
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl space-y-14 px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Official Surgeon Portrait */}
            <div className="lg:col-span-5">
              <div className="glass-obsidian overflow-hidden rounded-3xl p-5">
                <div className="relative overflow-hidden rounded-2xl border border-[#d4c0a1]/25 bg-[#080d17]">
                  <img
                    src={cms.surgeonPortraitUrl || DOCTOR_PROFILE.portraitUrl}
                    alt={`${DOCTOR_PROFILE.displayName} — Official Design Plastic Surgery Portrait`}
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070b] via-[#05070b]/80 to-transparent p-5">
                    <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#d4c0a1]/40 bg-[#05070b]/90 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#d4c0a1]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#9ad1e6]" />
                      Official Clinic Portrait
                    </span>
                    <p className="font-display mt-2 text-2xl text-[#f4f6f9]">
                      {DOCTOR_PROFILE.displayName}
                    </p>
                    <p className="font-mono-tech text-xs text-[#9ad1e6]">
                      FL Medical License #{DOCTOR_PROFILE.licenseNumber} • Active
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Verified Credentials Column */}
            <div className="space-y-6 lg:col-span-7">
              <div className="glass-champagne rounded-3xl p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-3xl text-[#f4f6f9]">
                    License &amp; Board Status
                  </h2>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
                    <ShieldCheck className="h-4 w-4" />
                    {DOCTOR_PROFILE.licenseStatus}
                  </span>
                </div>

                <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#c5cdd9]/12 bg-[#05070b]/60 p-4">
                    <dt className="font-mono-tech text-[10px] uppercase text-[#8a95a8]">
                      FL DOH Registered Name
                    </dt>
                    <dd className="mt-1 font-medium text-[#f4f6f9]">
                      {DOCTOR_PROFILE.dohLegalName}
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-[#c5cdd9]/12 bg-[#05070b]/60 p-4">
                    <dt className="font-mono-tech text-[10px] uppercase text-[#8a95a8]">
                      Florida Medical License
                    </dt>
                    <dd className="mt-1 font-medium text-[#9ad1e6]">
                      #{DOCTOR_PROFILE.licenseNumber} (Exp.{" "}
                      {DOCTOR_PROFILE.licenseExpiration})
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-[#c5cdd9]/12 bg-[#05070b]/60 p-4">
                    <dt className="font-mono-tech text-[10px] uppercase text-[#8a95a8]">
                      Verified Board Certification
                    </dt>
                    <dd className="mt-1 font-medium text-[#f4f6f9]">
                      {DOCTOR_PROFILE.boardCertification.verifiedBoard} —{" "}
                      {DOCTOR_PROFILE.boardCertification.specialty}
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-[#c5cdd9]/12 bg-[#05070b]/60 p-4">
                    <dt className="font-mono-tech text-[10px] uppercase text-[#8a95a8]">
                      Hospital Staff Privileges
                    </dt>
                    <dd className="mt-1 font-medium text-[#f4f6f9]">
                      {DOCTOR_PROFILE.hospitalPrivileges[0].hospital} (
                      {DOCTOR_PROFILE.hospitalPrivileges[0].location})
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#9ad1e6]/25 bg-[#9ad1e6]/8 p-4 text-xs leading-relaxed text-[#c5cdd9]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9ad1e6]" />
                  <div>
                    <p className="font-medium text-[#f4f6f9]">
                      Board Certification Clarity Note
                    </p>
                    <p className="mt-1">
                      {DOCTOR_PROFILE.boardCertification.verificationNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Education & Postgraduate Training */}
              <div className="glass-obsidian rounded-3xl p-7">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-5 w-5 text-[#9ad1e6]" />
                  <h2 className="font-display text-2xl text-[#f4f6f9]">
                    Medical Education &amp; Postgraduate Training
                  </h2>
                </div>
                <div className="mt-5 space-y-3">
                  {DOCTOR_PROFILE.education.map((edu) => (
                    <div
                      key={edu.institution + edu.credential}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#c5cdd9]/12 bg-[#05070b]/60 px-4 py-3.5"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4c0a1]" />
                        <div>
                          <p className="text-sm font-medium text-[#f4f6f9]">
                            {edu.institution}
                          </p>
                          <p className="text-xs text-[#8a95a8]">{edu.credential}</p>
                        </div>
                      </div>
                      <span className="font-mono-tech text-[11px] text-[#9ad1e6]">
                        {edu.year}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Address Transparency & Awards Notice */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="glass-obsidian rounded-2xl p-5 text-xs">
                  <div className="flex items-center gap-2 text-[#f4f6f9]">
                    <Building className="h-4 w-4 text-[#9ad1e6]" />
                    <span className="font-semibold">Practice Locations Noted</span>
                  </div>
                  <p className="mt-2 leading-relaxed text-[#8a95a8]">
                    Clinic Site: {DOCTOR_PROFILE.clinicPracticeAddress}
                    <br />
                    FL DOH Primary Record: {DOCTOR_PROFILE.dohPrimaryAddress}
                  </p>
                </div>
                <div className="glass-obsidian rounded-2xl p-5 text-xs">
                  <div className="flex items-center gap-2 text-[#f4f6f9]">
                    <Award className="h-4 w-4 text-[#d4c0a1]" />
                    <span className="font-semibold">Awards &amp; Honors</span>
                  </div>
                  <p className="mt-2 leading-relaxed text-[#8a95a8]">
                    {DOCTOR_PROFILE.awardsStatus}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/consultation"
                  className="rounded-full bg-[#f4f6f9] px-6 py-3 text-xs font-semibold text-[#05070b] transition hover:bg-[#9ad1e6]"
                >
                  Request a Consultation
                </Link>
                <a
                  href="https://mqa-internet.doh.state.fl.us/MQASearchServices/HealthCareProviders"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9ad1e6] hover:text-white"
                >
                  Verify independently on Florida DOH MQA
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
