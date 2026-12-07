import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { FaqAccordion, FaqItem } from "@/components/interactive/FaqAccordion";
import { CLINIC_INFO, DOCTOR_PROFILE } from "@/data/verification";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about Design Plastic Surgery Miami, Dr. Fernando J. Lora's verified credentials, consultations, and recovery expectations.",
};

const FAQ_ITEMS: FaqItem[] = [
  {
    category: "Clinic & Location",
    question: "Where is Design Plastic Surgery located?",
    answer: `Design Plastic Surgery is located at ${CLINIC_INFO.address.formatted}. You can reach our clinic lines at ${CLINIC_INFO.phones[0].number} or ${CLINIC_INFO.phones[1].number}, or email ${CLINIC_INFO.email}.`,
  },
  {
    category: "Surgeon Credentials",
    question: "How can I verify Dr. Fernando J. Lora's medical license and board certification?",
    answer: `Dr. Fernando J. Lora (listed on Florida DOH MQA as ${DOCTOR_PROFILE.dohLegalName}) holds active Florida Medical Doctor License #${DOCTOR_PROFILE.licenseNumber} (Status: ${DOCTOR_PROFILE.licenseStatus}, Expiration: ${DOCTOR_PROFILE.licenseExpiration}). Official records verify board certification by the ${DOCTOR_PROFILE.boardCertification.verifiedBoard} in ${DOCTOR_PROFILE.boardCertification.specialty}.`,
  },
  {
    category: "Consultations",
    question: "Does submitting the online booking form immediately confirm a surgery date?",
    answer:
      "No. Our online booking flow submits a structured consultation request with your preferred date and time window. Our Miami coordinator team confirms actual appointment availability directly with you.",
  },
  {
    category: "Safety & Recovery",
    question: "Are surgical outcomes and recovery times identical for every patient?",
    answer:
      "No. Every individual has distinct anatomy, skin elasticity, medical history, and healing capacity. General recovery timelines shared on this site are strictly educational; your surgeon provides personalized guidance after an in-person exam.",
  },
  {
    category: "Before & After Policy",
    question: "Why are patient before-and-after photographs gated on the website?",
    answer:
      "Per our strict medical ethics and privacy policy, we never display stock images or unverified photographs as actual patient outcomes. Online galleries remain locked until signed clinic patient releases are verified and published.",
  },
  {
    category: "Design AI Concierge",
    question: "Can Design AI Concierge tell me if I am medically cleared for surgery?",
    answer:
      "No. Design AI Concierge provides general procedure education, bilingual navigation, and consultation preparation assistance. It is not a medical professional and cannot diagnose, prescribe, or determine surgical candidacy.",
  },
];

export default function FaqsPage() {
  return (
    <>
      <PageHero
        kicker="Patient Education & Governance"
        title="Frequently Asked Questions."
        subtitle="Clear, transparent answers regarding Miami consultations, verified Florida medical records, procedural expectations, and clinic privacy standards."
      />

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>
    </>
  );
}
