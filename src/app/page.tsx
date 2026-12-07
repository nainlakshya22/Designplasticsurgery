import Link from "next/link";
import { ArrowRight, MessageSquareText } from "lucide-react";
import { CinematicsExperience } from "@/components/home/CinematicsExperience";
import { ProcedureShowcase } from "@/components/home/ProcedureShowcase";
import { TrustAndReviewsSection } from "@/components/home/TrustAndReviewsSection";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";
import { DesignAIConcierge } from "@/components/interactive/DesignAIConcierge";
import { SmartBookingFlow } from "@/components/interactive/SmartBookingFlow";
import { getCmsSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cms = await getCmsSettings();

  return (
    <>
      <CinematicsExperience
        heroHeadline={cms.heroHeadline}
        heroSubheadline={cms.heroSubheadline}
      />

      <ProcedureShowcase />

      {/* Section 9 — Interactive Before & After Verification Showcase */}
      <section className="border-t border-[#c5cdd9]/12 bg-[#070b14] py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <BeforeAfterSlider galleryEnabled={cms.beforeAfterGalleryEnabled} />
        </div>
      </section>

      <TrustAndReviewsSection />

      {/* Section 10 & 11 — Design AI Concierge + Smart Booking */}
      <section className="border-t border-[#c5cdd9]/12 bg-[#060911] py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:px-10">
          <div className="space-y-5 lg:col-span-5">
            <span className="font-mono-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#9ad1e6]">
              <MessageSquareText className="h-3.5 w-3.5" />
              Bilingual Clinical Education Assistant
            </span>
            <h2 className="font-display text-4xl font-light text-[#f4f6f9]">
              Design AI Concierge
            </h2>
            <p className="text-sm leading-relaxed text-[#8a95a8]">
              Explore procedure details, recovery guidance, and verified Florida
              DOH credentials in English or Spanish before submitting your
              consultation request.
            </p>
            <DesignAIConcierge inline />
          </div>

          <div className="lg:col-span-7">
            <SmartBookingFlow />
          </div>
        </div>
      </section>

      {/* Final Conversion Footer Banner */}
      <section className="border-t border-[#c5cdd9]/12 bg-gradient-to-b from-[#080f1e] to-[#05070b] py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
          <span className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#d4c0a1]">
            Design Plastic Surgery • Miami, Florida
          </span>
          <h2 className="font-display mt-3 text-4xl font-light text-[#f4f6f9] sm:text-5xl">
            Thoughtful Guidance Starts with a Private Conversation.
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-[#c5cdd9]">
            Visit 5733 NW 7th St, Miami, FL 33126 or call (305) 593-0056 to speak
            directly with our coordination team.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 rounded-full bg-[#f4f6f9] px-7 py-3.5 text-sm font-semibold text-[#05070b] transition hover:bg-[#9ad1e6]"
            >
              Start Consultation Request
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/doctor"
              className="rounded-full border border-[#c5cdd9]/25 px-7 py-3.5 text-sm font-medium text-[#f4f6f9] transition hover:border-[#9ad1e6]"
            >
              Verify Surgeon Credentials
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
