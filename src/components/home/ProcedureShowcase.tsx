"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import dynamic from "next/dynamic";
import {
  getProcedureImage,
  PROCEDURES,
  ProcedureCategory,
} from "@/data/procedures";

const ProcedureVisualizer3D = dynamic(
  () =>
    import("@/components/three/ProcedureVisualizer3D").then(
      (m) => m.ProcedureVisualizer3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="glass-obsidian flex h-[440px] items-center justify-center rounded-3xl">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#9ad1e6]/25 border-t-[#9ad1e6]" />
      </div>
    ),
  }
);

const CATEGORIES: ("All" | ProcedureCategory)[] = [
  "All",
  "Body",
  "Breast",
  "Face",
  "Combined",
];

export function ProcedureShowcase() {
  const [filter, setFilter] = useState<"All" | ProcedureCategory>("All");
  const visible =
    filter === "All"
      ? PROCEDURES
      : PROCEDURES.filter((p) => p.category === filter);

  const [selectedSlug, setSelectedSlug] = useState(PROCEDURES[0].slug);
  const active =
    PROCEDURES.find((p) => p.slug === selectedSlug) ?? PROCEDURES[0];

  return (
    <section className="border-t border-[#c5cdd9]/12 bg-[#060911] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#9ad1e6]">
              Interactive Treatment Explorer
            </span>
            <h2 className="font-display mt-3 text-4xl font-light text-[#f4f6f9] sm:text-5xl">
              Anatomical 3D Procedure Studio
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8a95a8]">
              Select any verified clinic procedure below to transition the 3D
              illustrative visualization and review clinical education, candidacy,
              and recovery expectations.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Procedure categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => {
                  setFilter(cat);
                  const first =
                    cat === "All"
                      ? PROCEDURES[0]
                      : PROCEDURES.find((p) => p.category === cat);
                  if (first) setSelectedSlug(first.slug);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  filter === cat
                    ? "bg-[#f4f6f9] text-[#05070b]"
                    : "border border-[#c5cdd9]/20 text-[#c5cdd9] hover:border-[#9ad1e6]/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Procedure Selector List */}
          <div className="space-y-3 lg:col-span-5">
            {visible.map((proc) => {
              const isSelected = proc.slug === active.slug;
              return (
                <button
                  key={proc.slug}
                  type="button"
                  onClick={() => setSelectedSlug(proc.slug)}
                  className={`flex w-full items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all ${
                    isSelected
                      ? "border-[#9ad1e6]/60 bg-[#0d182d] shadow-[0_0_32px_rgba(154,209,230,0.12)]"
                      : "border-[#c5cdd9]/12 bg-[#080d17]/70 hover:border-[#c5cdd9]/30"
                  }`}
                >
                  <img
                    src={getProcedureImage(proc.slug)}
                    alt={`${proc.title} illustrative preview`}
                    className="h-14 w-14 shrink-0 rounded-xl border border-[#c5cdd9]/15 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-base font-medium text-[#f4f6f9]">
                        {proc.title}
                      </span>
                      <span className="font-mono-tech shrink-0 rounded-full border border-[#c5cdd9]/20 px-2.5 py-0.5 text-[10px] uppercase text-[#9ad1e6]">
                        {proc.category}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-[#8a95a8]">
                      {proc.shortTagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive 3D Viewport + Active Summary */}
          <div className="space-y-5 lg:col-span-7">
            <ProcedureVisualizer3D
              model={active.visualization.model}
              sculptureImage={active.visualization.sculptureImage}
              focusY={active.visualization.focusY}
              cameraDistance={active.visualization.cameraDistance}
              cameraAngle={active.visualization.cameraAngle}
              highlightColor={active.visualization.highlightColor}
              zoneTitle={active.visualization.zoneTitle}
              zoneDescription={active.visualization.zoneDescription}
            />

            <div className="glass-obsidian overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="grid gap-6 sm:grid-cols-12 sm:items-center">
                <div className="relative overflow-hidden rounded-2xl border border-[#c5cdd9]/15 sm:col-span-4">
                  <img
                    src={getProcedureImage(active.slug)}
                    alt={`${active.title} illustrative clinical study`}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <span className="font-mono-tech absolute bottom-2 left-2 rounded-full bg-[#05070b]/85 px-2.5 py-0.5 text-[9px] uppercase tracking-wider text-[#d4c0a1]">
                    Illustrative Clinic Visual
                  </span>
                </div>
                <div className="sm:col-span-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#d4c0a1]">
                        {active.clinicalName}
                      </span>
                      <h3 className="font-display mt-1 text-3xl text-[#f4f6f9]">
                        {active.title}
                      </h3>
                    </div>
                    <Link
                      href={`/procedures/${active.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#9ad1e6] px-5 py-2.5 text-xs font-semibold text-[#05070b] transition hover:bg-white"
                    >
                      Full Procedure Dossier
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#c5cdd9]">
                    {active.overview}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#c5cdd9]/12 pt-4 text-xs text-[#8a95a8]">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-[#9ad1e6]" />
                  {active.recoverySourceNote}
                </span>
                <Link
                  href={`/consultation?procedure=${active.slug}`}
                  className="font-medium text-[#9ad1e6] hover:text-white"
                >
                  Request Consultation →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
