import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, ClipboardCheck, HeartHandshake, Microscope, Sparkles } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Patient Journey",
  description:
    "Step-by-step surgical consultation, evaluation, planning, procedure, and recovery pathway at Design Plastic Surgery Miami.",
};

const STAGES = [
  {
    num: "01",
    title: "Initial Inquiry & Consultation Request",
    icon: Sparkles,
    summary:
      "Connect with our Miami coordination desk online, by phone at (305) 593-0056, or via Design AI Concierge to prepare your questions.",
    checklist: [
      "Identify primary aesthetic goals and target areas",
      "Select preferred consultation format and date window",
      "Compile list of medications, supplements, and prior surgeries",
    ],
  },
  {
    num: "02",
    title: "Comprehensive Clinical Evaluation",
    icon: Microscope,
    summary:
      "Meet with the physician for an individualized anatomical assessment, medical history review, and discussion of safety prerequisites.",
    checklist: [
      "Skin elasticity, tissue structure, and symmetry evaluation",
      "Medical clearance and lab work requirements if indicated",
      "Candid discussion of realistic goals and limitations",
    ],
  },
  {
    num: "03",
    title: "Tailored Surgical Planning & Informed Consent",
    icon: ClipboardCheck,
    summary:
      "Review incision placement, anesthesia plan, facility details, preoperative nicotine/medication cessation rules, and recovery logistics.",
    checklist: [
      "Written preoperative and postoperative instructions",
      "Caregiver planning for the first 48–72 hours post-op",
      "Transparent review of risks, alternatives, and informed consent",
    ],
  },
  {
    num: "04",
    title: "Procedure Day & Safety Monitoring",
    icon: CalendarCheck,
    summary:
      "Preoperative surgical markings, anesthesia team verification, and careful surgical execution tailored to your customized plan.",
    checklist: [
      "Preoperative verification & anatomical marking",
      "Continuous perioperative physiological monitoring",
      "Post-anesthesia recovery observation prior to discharge",
    ],
  },
  {
    num: "05",
    title: "Structured Recovery & Follow-Up Care",
    icon: HeartHandshake,
    summary:
      "Scheduled postoperative check-ins, garment guidance, progressive mobility milestones, and long-term tissue maturation support.",
    checklist: [
      "Scheduled wound-check and suture/splint follow-ups",
      "Gradual return-to-activity clearance guided by healing",
      "Direct clinic contact line for any recovery questions",
    ],
  },
];

export default function PatientJourneyPage() {
  return (
    <>
      <PageHero
        kicker="Five-Stage Clinical Pathway"
        title="Your Transformation Journey."
        subtitle="A structured, safety-first progression from initial inquiry through surgical care and recovery support—designed so every patient feels informed at every step."
        badge="Miami Patient Care"
      />

      <section className="py-20">
        <div className="mx-auto max-w-5xl space-y-6 px-6 lg:px-10">
          {STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <article
                key={stage.num}
                className="glass-obsidian rounded-3xl p-7 sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#9ad1e6]/35 bg-[#9ad1e6]/10 text-[#9ad1e6]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#d4c0a1]">
                        Stage {stage.num}
                      </span>
                      <h2 className="font-display text-2xl text-[#f4f6f9] sm:text-3xl">
                        {stage.title}
                      </h2>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#c5cdd9]">
                  {stage.summary}
                </p>

                <ul className="mt-5 grid gap-2.5 border-t border-[#c5cdd9]/12 pt-5 sm:grid-cols-3">
                  {stage.checklist.map((item) => (
                    <li
                      key={item}
                      className="rounded-2xl border border-[#c5cdd9]/12 bg-[#05070b]/70 p-3.5 text-xs leading-relaxed text-[#c5cdd9]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
            <p className="text-xs text-[#8a95a8]">
              Note: Surgical candidacy and recovery schedules vary by patient health and procedure complexity.
            </p>
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 rounded-full bg-[#f4f6f9] px-7 py-3.5 text-xs font-semibold text-[#05070b] hover:bg-[#9ad1e6]"
            >
              Begin Stage 01 — Request Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
