import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Lock, Sparkles } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ProcedureVisualizer3D } from "@/components/three/ProcedureVisualizer3D";
import { ASSET_REGISTER, DOCTOR_PROFILE } from "@/data/verification";
import { getProcedureImage, PROCEDURES } from "@/data/procedures";

export const metadata: Metadata = {
  title: "Gallery & Visual Archive",
  description:
    "Explore Design Plastic Surgery's 3D sculptural studies, architectural gallery, and verified Media Asset Register.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        kicker="Visual & Sculptural Archive"
        title="Gallery of Form, Light & Transparency."
        subtitle="Explore our bespoke 3D Carrara marble sculptures alongside our public Media Asset Register—documenting provenance and licensing for every visual asset."
        badge="100% Provenance Tracked"
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-2">
            <ProcedureVisualizer3D
              model="bust"
              sculptureImage="/images/sculptures/hero-marble-bust.jpg"
              focusY={0.25}
              cameraDistance={3.1}
              cameraAngle={0.35}
              highlightColor="#9ad1e6"
              zoneTitle="Sculpture 01 — Velourine Classical Bust"
              zoneDescription="AI-rendered Carrara marble & 3D depth-lit form"
            />
            <ProcedureVisualizer3D
              model="contour"
              sculptureImage="/images/sculptures/ai-woman-torso.jpg"
              focusY={0.05}
              cameraDistance={3.2}
              cameraAngle={-0.45}
              highlightColor="#d4c0a1"
              zoneTitle="Anatomical Study 02 — Editorial Body Proportion"
              zoneDescription="Illustrative AI editorial model with proportion vectors"
            />
          </div>

          {/* Official Brand, Physician & Clinic Media Showcase */}
          <div className="space-y-6">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#d4c0a1]">
                Official Clinic Media Library
              </span>
              <h2 className="font-display mt-1 text-3xl text-[#f4f6f9]">
                Verified Brand, Physician &amp; Illustrative Procedure Visuals
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="glass-obsidian flex flex-col items-center justify-between rounded-3xl p-6 text-center">
                <img
                  src="/images/brand/dps-monogram.png"
                  alt="Official DPS Monogram"
                  className="h-36 w-auto object-contain"
                />
                <span className="font-mono-tech mt-3 text-[10px] uppercase text-[#d4c0a1]">
                  Official DPS Monogram
                </span>
              </div>

              <div className="glass-obsidian relative overflow-hidden rounded-3xl">
                <img
                  src={DOCTOR_PROFILE.portraitUrl}
                  alt={DOCTOR_PROFILE.displayName}
                  className="h-56 w-full object-cover object-top"
                />
                <div className="p-4">
                  <p className="text-sm font-medium text-[#f4f6f9]">
                    {DOCTOR_PROFILE.displayName}
                  </p>
                  <p className="font-mono-tech text-[10px] text-[#9ad1e6]">
                    Official Surgeon Portrait
                  </p>
                </div>
              </div>

              <div className="glass-obsidian relative overflow-hidden rounded-3xl">
                <img
                  src="/images/clinic/or-surgical-precision.webp"
                  alt="Surgical Precision Setting"
                  className="h-56 w-full object-cover"
                />
                <div className="p-4">
                  <p className="text-sm font-medium text-[#f4f6f9]">
                    Surgical Precision
                  </p>
                  <p className="font-mono-tech text-[10px] text-[#d4c0a1]">
                    Illustrative Clinic Media
                  </p>
                </div>
              </div>

              <div className="glass-obsidian relative overflow-hidden rounded-3xl">
                <img
                  src="/images/clinic/facial-surgical-care.webp"
                  alt="Facial Surgical Planning"
                  className="h-56 w-full object-cover"
                />
                <div className="p-4">
                  <p className="text-sm font-medium text-[#f4f6f9]">
                    Aesthetic Planning
                  </p>
                  <p className="font-mono-tech text-[10px] text-[#d4c0a1]">
                    Illustrative Clinic Media
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROCEDURES.map((proc) => (
                <Link
                  key={proc.slug}
                  href={`/procedures/${proc.slug}`}
                  className="glass-obsidian group overflow-hidden rounded-2xl transition hover:border-[#9ad1e6]/50"
                >
                  <img
                    src={getProcedureImage(proc.slug)}
                    alt={`${proc.title} illustrative media`}
                    className="h-40 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="p-3.5">
                    <p className="text-xs font-medium text-[#f4f6f9]">
                      {proc.title}
                    </p>
                    <p className="font-mono-tech text-[10px] text-[#8a95a8]">
                      Illustrative Procedure Media
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Media Asset Register (Section 7) */}
          <div className="glass-obsidian overflow-hidden rounded-3xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#c5cdd9]/15 px-6 py-5 sm:px-8">
              <div>
                <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#9ad1e6]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Internal &amp; Public Asset Register
                </span>
                <h2 className="font-display mt-1 text-3xl text-[#f4f6f9]">
                  Media Provenance &amp; Licensing Ledger
                </h2>
              </div>
              <Link
                href="/consultation"
                className="rounded-full border border-[#c5cdd9]/25 px-4 py-2 text-xs text-[#f4f6f9] hover:border-[#9ad1e6]"
              >
                Request Consultation
              </Link>
            </div>

            <div className="divide-y divide-[#c5cdd9]/10">
              {ASSET_REGISTER.map((asset) => (
                <div
                  key={asset.id}
                  className="grid gap-4 px-6 py-5 sm:grid-cols-12 sm:px-8"
                >
                  <div className="sm:col-span-4">
                    <p className="text-sm font-medium text-[#f4f6f9]">
                      {asset.subjectIdentification}
                    </p>
                    <p className="font-mono-tech mt-1 truncate text-[11px] text-[#8a95a8]">
                      {asset.assetUrl}
                    </p>
                  </div>
                  <div className="sm:col-span-5 text-xs leading-relaxed text-[#c5cdd9]">
                    <p>
                      <strong className="text-[#f4f6f9]">Source:</strong>{" "}
                      {asset.originalSource}
                    </p>
                    <p className="mt-1">
                      <strong className="text-[#f4f6f9]">Licensing:</strong>{" "}
                      {asset.licensingInfo}
                    </p>
                    <p className="mt-1 text-[#8a95a8]">
                      Placement: {asset.intendedPlacement}
                    </p>
                  </div>
                  <div className="flex items-start justify-end sm:col-span-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium ${
                        asset.permissionStatus === "verified_owned"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-amber-500/15 text-amber-300"
                      }`}
                    >
                      {asset.permissionStatus === "verified_owned" ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Lock className="h-3.5 w-3.5" />
                      )}
                      {asset.permissionStatus.replace(/_/g, " ")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
