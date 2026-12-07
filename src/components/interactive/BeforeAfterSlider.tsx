"use client";

import React, { useRef, useState } from "react";
import { Lock, Maximize2, MoveHorizontal, ShieldAlert, X } from "lucide-react";

interface BeforeAfterSliderProps {
  galleryEnabled?: boolean;
}

export function BeforeAfterSlider({
  galleryEnabled = false,
}: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [fullscreen, setFullscreen] = useState(false);
  const draggingRef = useRef(false);

  const updatePosition = (clientX: number, el: HTMLDivElement) => {
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture unsupported
    }
    updatePosition(e.clientX, e.currentTarget);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updatePosition(e.clientX, e.currentTarget);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  const SliderCanvas = (
    <div
      role="region"
      aria-label="Interactive before and after calibration viewer"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative h-[360px] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-[#c5cdd9]/20 bg-[#070b14] touch-none sm:h-[460px]"
    >
      {/* RIGHT LAYER (After / Explanatory Contour Study — 100% Full Face Uncropped) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#060911]">
        <img
          src="/images/clinic/aesthetic-profile.webp"
          alt="Illustrative Aesthetic Profile Study — Full Face Visible"
          draggable={false}
          className="h-full w-full object-contain opacity-90"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05070b]/55 via-transparent to-[#05070b]/70" />

        {/* Explanatory Anatomical Markup Callouts aligned to centered face */}
        <svg
          viewBox="0 0 800 460"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M395 145 L495 118"
            stroke="#9ad1e6"
            strokeWidth="1.3"
            strokeDasharray="4 4"
            fill="none"
          />
          <path
            d="M405 225 L505 225"
            stroke="#d4c0a1"
            strokeWidth="1.3"
            fill="none"
          />
          <path
            d="M390 295 L495 322"
            stroke="#9ad1e6"
            strokeWidth="1.3"
            strokeDasharray="4 4"
            fill="none"
          />
          <circle cx="395" cy="145" r="4" fill="#9ad1e6" />
          <circle cx="405" cy="225" r="4" fill="#d4c0a1" />
          <circle cx="390" cy="295" r="4" fill="#9ad1e6" />
        </svg>

        {/* Explanatory Legend Panel on Far Right (Never overlaps centered face) */}
        <div className="pointer-events-none absolute right-4 top-1/2 z-10 hidden w-56 -translate-y-1/2 space-y-2 rounded-2xl border border-[#c5cdd9]/20 bg-[#05070b]/90 p-3.5 text-left backdrop-blur-md lg:block">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#d4c0a1]">
            Explanatory Zone Markup
          </p>
          <div className="space-y-2 text-[11px] leading-snug text-[#c5cdd9]">
            <p>
              <span className="font-semibold text-[#9ad1e6]">01 Mid-Face &amp; Nasal:</span>{" "}
              Dorsal bridge &amp; cheekbone symmetry vector
            </p>
            <p>
              <span className="font-semibold text-[#d4c0a1]">02 Jawline Plane:</span>{" "}
              Mandibular contour &amp; lower-face balance
            </p>
            <p>
              <span className="font-semibold text-[#9ad1e6]">03 Cervical Angle:</span>{" "}
              Submental &amp; neck transition line
            </p>
          </div>
        </div>
      </div>

      {/* LEFT LAYER (Before / Baseline Anatomical Mapping — 100% Full Face Uncropped) */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden bg-[#05070b]"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img
          src="/images/sculptures/ai-woman-face.jpg"
          alt="Illustrative Preoperative Anatomical Mapping — Full Face"
          draggable={false}
          className="h-full w-full object-contain opacity-95"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05070b]/60 via-transparent to-[#05070b]/35" />
        <div className="pointer-events-none absolute left-4 top-1/2 z-10 hidden w-52 -translate-y-1/2 rounded-2xl border border-[#9ad1e6]/25 bg-[#05070b]/90 p-3 text-left backdrop-blur-md lg:block">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9ad1e6]">
            Baseline Planning Grid
          </p>
          <p className="mt-1 text-[11px] leading-snug text-[#c5cdd9]">
            Full-face vector mapping of brow, nasal bridge, cheekbone, jawline, and neck.
          </p>
        </div>
      </div>

      {/* Draggable Handle */}
      <div
        className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-[#9ad1e6] shadow-[0_0_16px_rgba(154,209,230,0.9)]"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#9ad1e6] bg-[#05070b]/95 text-[#9ad1e6] shadow-xl">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      {/* Labels & Fullscreen Trigger */}
      <span className="font-mono-tech absolute left-4 top-4 rounded-full border border-[#c5cdd9]/20 bg-[#05070b]/80 px-3 py-1 text-[10px] uppercase tracking-wider text-[#9ad1e6]">
        {galleryEnabled ? "Before" : "Baseline Grid"}
      </span>
      <span className="font-mono-tech absolute right-14 top-4 rounded-full border border-[#d4c0a1]/25 bg-[#05070b]/80 px-3 py-1 text-[10px] uppercase tracking-wider text-[#d4c0a1]">
        {galleryEnabled ? "After" : "Contour Study"}
      </span>
      <button
        type="button"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          setFullscreen(!fullscreen);
        }}
        aria-label={fullscreen ? "Exit fullscreen" : "View fullscreen"}
        className="absolute right-4 top-3.5 z-20 rounded-full border border-[#c5cdd9]/20 bg-[#05070b]/85 p-2 text-[#c5cdd9] transition hover:border-[#9ad1e6] hover:text-white"
      >
        {fullscreen ? <X className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
      </button>

      {!galleryEnabled && (
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d4c0a1]/35 bg-[#05070b]/90 px-4 py-1.5 text-xs text-[#d4c0a1] backdrop-blur-md">
            <Lock className="h-3.5 w-3.5" />
            <span>
              Clinic Patient Gallery Locked — Awaiting Authorized Clinic Photography Release
            </span>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#9ad1e6]">
            Interactive Comparison Engine
          </span>
          <h3 className="font-display text-2xl text-[#f4f6f9] sm:text-3xl">
            Before &amp; After Verification Vault
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="ba-range" className="sr-only">
            Comparison slider position
          </label>
          <input
            id="ba-range"
            type="range"
            min={0}
            max={100}
            value={Math.round(sliderPos)}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="w-32 accent-[#9ad1e6]"
          />
        </div>
      </div>

      {fullscreen ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#05070b]/95 p-6 backdrop-blur-xl">
          <div className="w-full max-w-5xl">{SliderCanvas}</div>
        </div>
      ) : (
        SliderCanvas
      )}

      <div className="flex items-start gap-3 rounded-2xl border border-[#c5cdd9]/14 bg-[#0a1120]/70 p-4 text-xs leading-relaxed text-[#c5cdd9]">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#d4c0a1]" />
        <p>
          <strong className="text-[#f4f6f9]">
            Individual Results Vary &amp; Strict Authenticity Policy:
          </strong>{" "}
          Design Plastic Surgery never displays stock imagery or synthetic simulations
          as actual patient outcomes. This interactive slider remains in{" "}
          <em>Illustrative Calibration Mode</em> until signed, clinic-authorized
          before-and-after patient photography is published via the Admin Command Center.
        </p>
      </div>
    </div>
  );
}
