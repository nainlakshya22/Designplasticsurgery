import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CLINIC_INFO } from "@/data/verification";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy and personal data handling practices for Design Plastic Surgery (Miami, FL).",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        kicker="Legal & Data Governance"
        title="Privacy Policy."
        subtitle="How Design Plastic Surgery collects, validates, and safeguards visitor inquiry and consultation request data."
      />

      <section className="py-16">
        <div className="glass-obsidian mx-auto max-w-4xl space-y-6 rounded-3xl px-6 py-10 text-sm leading-relaxed text-[#c5cdd9] sm:px-10">
          <p>
            <strong className="text-[#f4f6f9]">1. Information Collected:</strong>{" "}
            When you submit a consultation request or contact inquiry on this
            website, we collect only the contact and scheduling details you
            voluntarily provide (name, email, telephone number, preferred
            language, procedure topic, and scheduling preferences).
          </p>
          <p>
            <strong className="text-[#f4f6f9]">
              2. Sensitive Health Information Notice:
            </strong>{" "}
            This public website intake form is designed strictly for scheduling
            and general inquiry coordination. Please do not submit detailed
            medical histories, Social Security numbers, or diagnostic records
            through web forms or Design AI Concierge. This website does not claim
            HIPAA certification for unauthenticated web chat interactions.
          </p>
          <p>
            <strong className="text-[#f4f6f9]">3. Purpose &amp; Security:</strong>{" "}
            Submitted requests are validated server-side, protected by rate
            limits and spam-filtering checks, and transmitted to authorized
            clinic coordination personnel solely to respond to your inquiry.
          </p>
          <p>
            <strong className="text-[#f4f6f9]">4. Cookies:</strong> Essential
            session cookies are used for administrative authentication and
            consent preferences. You may select Essential Only in our cookie
            banner at any time.
          </p>
          <p>
            <strong className="text-[#f4f6f9]">5. Contact for Privacy Requests:</strong>{" "}
            Email{" "}
            <a
              href={`mailto:${CLINIC_INFO.email}`}
              className="text-[#9ad1e6] underline"
            >
              {CLINIC_INFO.email}
            </a>{" "}
            or call {CLINIC_INFO.phones[0].number}.
          </p>
        </div>
      </section>
    </>
  );
}
