import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Stethoscope,
} from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ProcedureVisualizer3D } from "@/components/three/ProcedureVisualizer3D";
import { getProcedureBySlug, getProcedureImage, PROCEDURES } from "@/data/procedures";

export function generateStaticParams() {
  return PROCEDURES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const proc = getProcedureBySlug(slug);
  if (!proc) return { title: "Procedure Not Found" };
  return {
    title: `${proc.title} (${proc.clinicalName})`,
    description: `${proc.overview} Consultation & recovery education at Design Plastic Surgery Miami.`,
  };
}

export default async function IndividualProcedurePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const proc = getProcedureBySlug(slug);
  if (!proc) notFound();

  const related = PROCEDURES.filter((p) => p.slug !== proc.slug).slice(0, 3);

  return (
    <>
      <PageHero
        kicker={`${proc.category} Procedure • ${proc.clinicalName}`}
        title={proc.title}
        subtitle={proc.overview}
        badge="Individual Results Vary"
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl space-y-16 px-6 lg:px-10">
          <div className="flex items-center justify-between">
            <Link
              href="/procedures"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#9ad1e6] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Procedures
            </Link>
            <Link
              href={`/consultation?procedure=${proc.slug}`}
              className="rounded-full bg-[#f4f6f9] px-5 py-2.5 text-xs font-semibold text-[#05070b] transition hover:bg-[#9ad1e6]"
            >
              Request {proc.title} Consultation
            </Link>
          </div>

          {/* 3D Visualization + Procedure Visual & What It Involves */}
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <ProcedureVisualizer3D
                model={proc.visualization.model}
                sculptureImage={proc.visualization.sculptureImage}
                focusY={proc.visualization.focusY}
                cameraDistance={proc.visualization.cameraDistance}
                cameraAngle={proc.visualization.cameraAngle}
                highlightColor={proc.visualization.highlightColor}
                zoneTitle={proc.visualization.zoneTitle}
                zoneDescription={proc.visualization.zoneDescription}
              />

              <div className="glass-obsidian overflow-hidden rounded-3xl">
                <div className="relative h-64 w-full overflow-hidden">
                  <img
                    src={getProcedureImage(proc.slug)}
                    alt={`${proc.title} — Official Clinic Illustrative Media`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070b] via-transparent to-transparent" />
                  <span className="font-mono-tech absolute bottom-3 left-4 rounded-full border border-[#d4c0a1]/35 bg-[#05070b]/85 px-3 py-1 text-[10px] uppercase tracking-wider text-[#d4c0a1]">
                    Illustrative Surgical Education Visual • Not a Patient Outcome Guarantee
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="glass-obsidian rounded-3xl p-7">
                <h2 className="font-display text-3xl text-[#f4f6f9]">
                  What the Procedure Involves
                </h2>
                <ul className="mt-5 space-y-3">
                  {proc.whatItInvolves.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#c5cdd9]"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#9ad1e6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-obsidian rounded-3xl p-7">
                <h2 className="font-display text-3xl text-[#f4f6f9]">
                  Who May Be an Appropriate Candidate
                </h2>
                <ul className="mt-5 space-y-3">
                  {proc.candidacy.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#c5cdd9]"
                    >
                      <Stethoscope className="mt-1 h-4 w-4 shrink-0 text-[#d4c0a1]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Consultation & Recovery Timeline */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="glass-obsidian rounded-3xl p-7 lg:col-span-5">
              <h2 className="font-display text-3xl text-[#f4f6f9]">
                Consultation Expectations
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#c5cdd9]">
                {proc.consultationInfo.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9ad1e6]" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>

              <h3 className="font-display mt-8 text-2xl text-[#f4f6f9]">
                Risks &amp; Safety Considerations
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#8a95a8]">
                {proc.risksAndConsiderations.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="glass-obsidian rounded-3xl p-7 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-3xl text-[#f4f6f9]">
                  General Recovery Milestones
                </h2>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#9ad1e6]">
                  <Clock className="h-3.5 w-3.5" />
                  Illustrative Timelines
                </span>
              </div>
              <p className="mt-2 text-xs text-[#8a95a8]">
                {proc.recoverySourceNote}
              </p>

              <div className="mt-6 space-y-4">
                {proc.recoveryTimeline.map((phase) => (
                  <div
                    key={phase.phase}
                    className="rounded-2xl border border-[#c5cdd9]/14 bg-[#05070b]/75 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#f4f6f9]">
                        {phase.phase}
                      </span>
                      <span className="font-mono-tech rounded-full border border-[#9ad1e6]/30 px-2.5 py-0.5 text-[11px] text-[#9ad1e6]">
                        {phase.timeframe}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#c5cdd9]">
                      {phase.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Procedure FAQs */}
          <div className="glass-obsidian rounded-3xl p-7">
            <h2 className="font-display text-3xl text-[#f4f6f9]">
              Procedure Questions
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {proc.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-[#c5cdd9]/12 bg-[#05070b]/70 p-5"
                >
                  <p className="text-sm font-semibold text-[#f4f6f9]">{faq.q}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#c5cdd9]">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Medical Disclaimer */}
          <div className="flex items-start gap-3 rounded-3xl border border-[#d4c0a1]/30 bg-[#0a1120] p-6 text-xs leading-relaxed text-[#c5cdd9]">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#d4c0a1]" />
            <div>
              <p className="font-semibold text-[#f4f6f9]">
                Medical Disclaimer — Individual Evaluation Required
              </p>
              <p className="mt-1">
                Information on this page is strictly educational and does not
                constitute medical advice or guarantee specific surgical outcomes.
                No aesthetic procedure is suitable for everyone. Candidacy,
                surgical risk, and recovery timelines must be evaluated in person
                by a licensed physician.
              </p>
            </div>
          </div>

          {/* Related Procedures + CTA */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-[#f4f6f9]">
                Explore Related Disciplines
              </h2>
              <Link
                href={`/consultation?procedure=${proc.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#9ad1e6] px-6 py-3 text-xs font-semibold text-[#05070b] hover:bg-white"
              >
                Book {proc.title} Consultation
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/procedures/${r.slug}`}
                  className="glass-obsidian rounded-2xl p-5 transition hover:border-[#9ad1e6]/50"
                >
                  <span className="font-mono-tech text-[10px] uppercase text-[#9ad1e6]">
                    {r.category}
                  </span>
                  <p className="font-display mt-1 text-2xl text-[#f4f6f9]">
                    {r.title}
                  </p>
                  <p className="mt-1 text-xs text-[#8a95a8]">{r.shortTagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
