import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Terms of Use & Medical Disclaimers",
  description:
    "Terms of Use, medical disclaimers, and illustrative 3D visualization notices for Design Plastic Surgery Miami.",
};

export default function TermsOfUsePage() {
  return (
    <>
      <PageHero
        kicker="Legal & Clinical Notices"
        title="Terms of Use & Medical Disclaimers."
        subtitle="Important disclosures governing educational surgical content, 3D visualizations, and Design AI Concierge."
      />

      <section className="py-16">
        <div className="glass-obsidian mx-auto max-w-4xl space-y-6 rounded-3xl px-6 py-10 text-sm leading-relaxed text-[#c5cdd9] sm:px-10">
          <p>
            <strong className="text-[#f4f6f9]">1. No Medical Advice:</strong>{" "}
            All text, recovery timelines, FAQs, and automated responses from
            Design AI Concierge on this website are provided solely for general
            educational purposes. Nothing on this site constitutes medical
            advice, diagnosis, treatment recommendation, or creation of a
            physician-patient relationship.
          </p>
          <p>
            <strong className="text-[#f4f6f9]">
              2. Individual Results Vary:
            </strong>{" "}
            Surgical outcomes, recovery durations, scarring, and risks vary
            significantly between individuals. No procedure is appropriate for
            every patient, and no outcome can be guaranteed.
          </p>
          <p>
            <strong className="text-[#f4f6f9]">
              3. Illustrative 3D Visualizations:
            </strong>{" "}
            The 3D Carrara marble bust and 3D body-contour sculptures displayed on
            this website are artistic, illustrative educational visualizations
            only. They are non-diagnostic and do not predict individual surgical
            results.
          </p>
          <p>
            <strong className="text-[#f4f6f9]">
              4. Photography &amp; Intellectual Property:
            </strong>{" "}
            All custom 3D assets and web architecture are proprietary. Clinical
            before-and-after patient photography is published only upon verified
            written patient authorization.
          </p>
        </div>
      </section>
    </>
  );
}
