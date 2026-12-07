import type { Metadata } from "next";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";
import { getCmsSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Before & After",
  description:
    "Interactive before-and-after comparison viewer for Design Plastic Surgery Miami. Strictly displays only written-authorized clinic patient photography.",
};

export default async function BeforeAfterPage() {
  const cms = await getCmsSettings();

  return (
    <>
      <PageHero
        kicker="Clinical Outcomes Archive"
        title="Before & After Comparison Vault."
        subtitle="Built with an interactive touch-responsive slider, full-screen inspection, and strict patient-privacy governance. Zero fabricated or stock outcomes are ever displayed."
        badge={
          cms.beforeAfterGalleryEnabled
            ? "Authorized Clinic Archive"
            : "Awaiting Signed Clinic Releases"
        }
      />

      <section className="py-20">
        <div className="mx-auto max-w-6xl space-y-12 px-6 lg:px-10">
          <BeforeAfterSlider galleryEnabled={cms.beforeAfterGalleryEnabled} />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="glass-obsidian rounded-3xl p-7">
              <div className="flex items-center gap-2 text-[#9ad1e6]">
                <Lock className="h-4 w-4" />
                <span className="font-mono-tech text-xs uppercase tracking-wider">
                  Patient Privacy &amp; Consent Standard
                </span>
              </div>
              <h2 className="font-display mt-3 text-2xl text-[#f4f6f9]">
                Why Unverified Photos Are Never Substituted
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#c5cdd9]">
                Every clinical before-and-after photograph published on a medical
                website requires explicit written authorization from the patient
                and verification by the practice. Until Design Plastic Surgery
                releases authorized case sets through the Admin Command Center,
                this slider runs in Illustrative Proportion Mode.
              </p>
            </div>

            <div className="glass-obsidian flex flex-col justify-between rounded-3xl p-7">
              <div>
                <div className="flex items-center gap-2 text-[#d4c0a1]">
                  <ShieldCheck className="h-4 w-4" />
                  <span className="font-mono-tech text-xs uppercase tracking-wider">
                    In-Clinic Portfolio Review
                  </span>
                </div>
                <h2 className="font-display mt-3 text-2xl text-[#f4f6f9]">
                  View Relevant Examples in Person
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#c5cdd9]">
                  During your in-person consultation at 5733 NW 7th St, Miami,
                  you can discuss appropriate anatomical expectations and view
                  clinic-maintained portfolios relevant to your body frame.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/consultation"
                  className="inline-block rounded-full bg-[#f4f6f9] px-6 py-2.5 text-xs font-semibold text-[#05070b] hover:bg-[#9ad1e6]"
                >
                  Request Private Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
