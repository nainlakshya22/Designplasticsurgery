import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ProcedureShowcase } from "@/components/home/ProcedureShowcase";
import { getProcedureImage, PROCEDURES } from "@/data/procedures";

export const metadata: Metadata = {
  title: "Procedures",
  description:
    "Explore verified plastic & aesthetic surgery categories at Design Plastic Surgery Miami: BBL, Tummy Tuck, Mommy Makeover, Breast Augmentation, Liposuction, Facelift, Rhinoplasty, and Body Sculpting.",
};

export default function ProceduresHubPage() {
  return (
    <>
      <PageHero
        kicker="Surgical & Aesthetic Disciplines"
        title="Personalized Surgical Artistry."
        subtitle="Explore all eight verified procedure categories offered at Design Plastic Surgery in Miami. Each treatment plan is customized following an in-person clinical evaluation."
        badge="8 Verified Categories"
      />

      <ProcedureShowcase />

      <section className="border-t border-[#c5cdd9]/12 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="font-display text-3xl text-[#f4f6f9] sm:text-4xl">
            Complete Procedure Directory
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCEDURES.map((proc) => (
              <Link
                key={proc.slug}
                href={`/procedures/${proc.slug}`}
                className="glass-obsidian group flex flex-col justify-between overflow-hidden rounded-3xl transition hover:border-[#9ad1e6]/55"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden border-b border-[#c5cdd9]/12">
                    <img
                      src={getProcedureImage(proc.slug)}
                      alt={`${proc.title} illustrative guide`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05070b] via-transparent to-transparent" />
                    <span className="font-mono-tech absolute bottom-3 left-4 rounded-full border border-[#9ad1e6]/30 bg-[#05070b]/85 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.2em] text-[#9ad1e6]">
                      {proc.category}
                    </span>
                  </div>
                  <div className="p-6 pb-2">
                    <h3 className="font-display text-2xl text-[#f4f6f9] group-hover:text-[#9ad1e6]">
                      {proc.title}
                    </h3>
                    <p className="mt-1 text-[11px] text-[#d4c0a1]">
                      {proc.clinicalName}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#8a95a8]">
                      {proc.shortTagline}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f4f6f9] group-hover:text-[#9ad1e6]">
                    View clinical dossier
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
