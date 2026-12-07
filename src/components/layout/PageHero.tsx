import React from "react";

interface PageHeroProps {
  kicker: string;
  title: string;
  subtitle: string;
  badge?: string;
}

export function PageHero({ kicker, title, subtitle, badge }: PageHeroProps) {
  return (
    <section className="gallery-grid-bg relative border-b border-[#c5cdd9]/12 pt-36 pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#9ad1e6]/10 blur-[120px]"
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#9ad1e6]">
            {kicker}
          </span>
          {badge && (
            <span className="font-mono-tech rounded-full border border-[#d4c0a1]/30 bg-[#0a1120] px-3.5 py-1 text-[10px] uppercase tracking-widest text-[#d4c0a1]">
              {badge}
            </span>
          )}
        </div>
        <h1 className="font-display mt-4 max-w-4xl text-4xl font-light text-[#f4f6f9] sm:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#c5cdd9]">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
