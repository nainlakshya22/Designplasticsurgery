"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import dynamic from "next/dynamic";

const MarbleBustStage = dynamic(
  () => import("@/components/three/MarbleBustStage").then((m) => m.MarbleBustStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#9ad1e6]/25 border-t-[#9ad1e6]" />
      </div>
    ),
  }
);
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PROCEDURES } from "@/data/procedures";
import { CLINIC_INFO, DOCTOR_PROFILE } from "@/data/verification";

gsap.registerPlugin(ScrollTrigger);

interface CinematicsExperienceProps {
  heroHeadline?: string;
  heroSubheadline?: string;
}

const CHAPTERS = [
  {
    num: "01",
    slug: "art-of-beauty",
    title: "The Art of Beauty",
    kicker: "Chapter 01 — Sculptural Form & Balance",
    body: "Like classical Carrara marble, refined aesthetic surgery begins with proportion, light, and respect for natural anatomy—never exaggerated templates.",
    detail: "Marble Bust → Anatomical Wireframe Calibration",
  },
  {
    num: "02",
    slug: "personalized-procedures",
    title: "Personalized Procedures",
    kicker: "Chapter 02 — Verified Clinical Disciplines",
    body: "From body contouring and breast procedures to facial refinement, every surgical plan at Design Plastic Surgery is individualized following physical evaluation.",
    detail: "8 Verified Surgical Categories • Miami, FL",
  },
  {
    num: "03",
    slug: "precision-expertise",
    title: "Precision & Expertise",
    kicker: "Chapter 03 — Verified Surgical Leadership",
    body: `Led by ${DOCTOR_PROFILE.displayName}, practicing since ${DOCTOR_PROFILE.yearBeganPracticing} with active Florida Medical License #${DOCTOR_PROFILE.licenseNumber} and American Board of Surgery (ABS) certification.`,
    detail: "Florida DOH Verified • Clear / Active Status",
  },
  {
    num: "04",
    slug: "transformation-journey",
    title: "Your Transformation Journey",
    kicker: "Chapter 04 — Five-Stage Clinical Pathway",
    body: "Consultation, medical evaluation, tailored procedural planning, accredited surgical care, and structured postoperative recovery follow-ups.",
    detail: "Transparent Expectations • Safety-First Protocols",
  },
  {
    num: "05",
    slug: "begin-your-journey",
    title: "Begin Your Journey",
    kicker: "Chapter 05 — Private Miami Consultation",
    body: "Schedule a thoughtful conversation at 5733 NW 7th St, Miami—or consult our Design AI Concierge to prepare your questions beforehand.",
    detail: "5733 NW 7th St, Miami, FL 33126",
  },
];

const JOURNEY_STEPS = [
  { step: "01", label: "Private Consultation", desc: "Share goals, medical history, and priorities." },
  { step: "02", label: "Clinical Evaluation", desc: "In-person anatomical assessment & health clearance." },
  { step: "03", label: "Procedure Planning", desc: "Individualized surgical strategy & informed consent." },
  { step: "04", label: "Surgical Care", desc: "Precision execution with safety monitoring." },
  { step: "05", label: "Guided Recovery", desc: "Structured follow-ups and healing milestones." },
];

export function CinematicsExperience({
  heroHeadline = "THE ART OF REFINED BEAUTY.",
  heroSubheadline = "Advanced Aesthetic Care. Thoughtful Precision. Personalized Results.",
}: CinematicsExperienceProps) {
  const heroRef = useRef<HTMLElement>(null);
  const chaptersWrapperRef = useRef<HTMLElement>(null);
  const [heroScroll, setHeroScroll] = useState(0);
  const [chapterScroll, setChapterScroll] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero entrance timeline
      gsap.from(".hero-stagger", {
        y: 34,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(".hero-svg-line", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.2,
        delay: 0.35,
        ease: "power2.out",
      });

      // Hero scroll parallax
      if (heroRef.current) {
        ScrollTrigger.create({
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => setHeroScroll(self.progress),
        });
      }

      // Five scroll-driven chapters progress & transitions
      if (chaptersWrapperRef.current) {
        ScrollTrigger.create({
          trigger: chaptersWrapperRef.current,
          start: "top center",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => setChapterScroll(self.progress),
        });

        const chapterEls = gsap.utils.toArray<HTMLElement>(".chapter-card");
        chapterEls.forEach((el, idx) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 58%",
            end: "bottom 42%",
            onEnter: () => setActiveChapter(idx),
            onEnterBack: () => setActiveChapter(idx),
          });

          gsap.fromTo(
            el.querySelector(".chapter-inner"),
            { y: 42, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 78%",
                end: "top 38%",
                scrub: 0.6,
              },
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ============================================================
          SECTION 2 — CINEMATIC HERO EXPERIENCE
      ============================================================ */}
      <section
        ref={heroRef}
        className="gallery-grid-bg relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
      >
        {/* Atmospheric backdrop lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full bg-[#9ad1e6]/12 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-[-10%] h-[460px] w-[460px] rounded-full bg-[#d4c0a1]/8 blur-[130px]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:px-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="hero-stagger mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#9ad1e6]/25 bg-[#0a1120]/80 px-4 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9ad1e6]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#c5cdd9]">
                Miami, Florida • 5733 NW 7th St
              </span>
            </div>

            <h1 className="hero-stagger font-display text-5xl font-light leading-[0.98] tracking-tight text-[#f4f6f9] sm:text-6xl xl:text-[5.25rem]">
              {heroHeadline.split("REFINED BEAUTY.").length > 1 ? (
                <>
                  {heroHeadline.split("REFINED BEAUTY.")[0]}
                  <span className="marble-text-gradient italic font-normal">
                    REFINED BEAUTY.
                  </span>
                </>
              ) : (
                <span className="marble-text-gradient">{heroHeadline}</span>
              )}
            </h1>

            <div className="hero-svg-line hairline-divider my-7 max-w-md" />

            <p className="hero-stagger max-w-xl text-base leading-relaxed text-[#c5cdd9] sm:text-lg">
              {heroSubheadline}
            </p>

            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton
                href="/procedures"
                variant="primary"
                ctaKey="explore_procedures"
              >
                Explore Procedures
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                href="/consultation"
                variant="secondary"
                ctaKey="request_consultation"
              >
                Request a Consultation
              </MagneticButton>
            </div>

            {/* Verified clinical credibility strip */}
            <div className="hero-stagger mt-11 grid max-w-xl grid-cols-1 gap-3 border-t border-[#c5cdd9]/15 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8a95a8]">
                  Medical Lead
                </p>
                <p className="mt-1 text-sm font-medium text-[#f4f6f9]">
                  Dr. Fernando J. Lora
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8a95a8]">
                  FL DOH License
                </p>
                <p className="mt-1 text-sm font-medium text-[#9ad1e6]">
                  #ME45837 • Active
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8a95a8]">
                  Board Certification
                </p>
                <p className="mt-1 text-sm font-medium text-[#d4c0a1]">
                  ABS General Surgery
                </p>
              </div>
            </div>
          </div>

          {/* Right 3D Marble Bust Centerpiece */}
          <div className="relative h-[430px] sm:h-[520px] lg:col-span-6 lg:h-[640px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full border border-[#c5cdd9]/10 bg-radial from-[#9ad1e6]/8 via-transparent to-transparent"
            />
            <MarbleBustStage scrollProgress={heroScroll} mode="hero" />

            {/* Floating gallery plaque */}
            <div className="glass-obsidian pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl px-4 py-3 sm:left-8 sm:right-8">
              <div>
                <span className="font-mono-tech block text-[10px] uppercase tracking-[0.2em] text-[#9ad1e6]">
                  Sculptural Study 01
                </span>
                <span className="text-xs text-[#c5cdd9]">
                  Carrara Marble Form • Interactive WebGL GLB
                </span>
              </div>
              <span className="font-mono-tech text-[10px] text-[#d4c0a1]">
                ILLUSTRATIVE ART
              </span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#chapters"
          aria-label="Scroll to Five Visual Chapters"
          className="hero-stagger absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.25em] text-[#8a95a8] transition hover:text-[#9ad1e6]"
        >
          <span>Scroll Chapters</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-[#9ad1e6]" />
        </a>
      </section>

      {/* ============================================================
          SECTION 3 — FIVE SCROLL-DRIVEN VISUAL CHAPTERS
      ============================================================ */}
      <section
        id="chapters"
        ref={chaptersWrapperRef}
        className="relative border-t border-[#c5cdd9]/12 bg-[#05070b]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-20 lg:grid-cols-12 lg:px-10">
          {/* Sticky Left 3D Stage */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="glass-obsidian relative overflow-hidden rounded-3xl p-4">
                <div className="flex items-center justify-between border-b border-[#c5cdd9]/12 px-3 pb-3">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#9ad1e6]">
                    Chapter {CHAPTERS[activeChapter]?.num} / 05
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#d4c0a1]">
                    {activeChapter === 1 || activeChapter === 3
                      ? "BODY CONTOUR 3D"
                      : "MARBLE BUST 3D"}
                  </span>
                </div>

                <div className="h-[360px] w-full sm:h-[430px]">
                  <MarbleBustStage
                    scrollProgress={chapterScroll}
                    activeChapter={activeChapter}
                    mode="chapters"
                  />
                </div>

                {/* Progress Indicator Dots */}
                <div className="mt-3 flex items-center justify-between border-t border-[#c5cdd9]/12 px-2 pt-3">
                  <div className="flex items-center gap-2">
                    {CHAPTERS.map((ch, idx) => (
                      <span
                        key={ch.num}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === activeChapter
                            ? "w-7 bg-[#9ad1e6]"
                            : "w-2 bg-[#c5cdd9]/25"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#8a95a8]">
                    {CHAPTERS[activeChapter]?.detail}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Scroll Storytelling Chapters */}
          <div className="space-y-24 lg:col-span-7 lg:py-8">
            {CHAPTERS.map((chapter, idx) => (
              <article
                key={chapter.num}
                className="chapter-card min-h-[58vh] flex items-center"
              >
                <div
                  className={`chapter-inner w-full rounded-3xl border p-8 transition-colors duration-500 sm:p-10 ${
                    activeChapter === idx
                      ? "border-[#9ad1e6]/35 bg-[#0a1120]/85 shadow-[0_0_60px_rgba(154,209,230,0.08)]"
                      : "border-[#c5cdd9]/12 bg-[#080c15]/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#9ad1e6]">
                      {chapter.kicker}
                    </span>
                    <span className="font-display text-3xl text-[#d4c0a1]/60">
                      {chapter.num}
                    </span>
                  </div>

                  <h2 className="font-display mt-4 text-3xl font-light text-[#f4f6f9] sm:text-5xl">
                    {chapter.title}
                  </h2>

                  <p className="mt-5 text-base leading-relaxed text-[#c5cdd9]">
                    {chapter.body}
                  </p>

                  {/* Chapter-specific rich visual architecture */}
                  {idx === 0 && (
                    <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#c5cdd9]/12 pt-6">
                      <div>
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8a95a8]">
                          Material Philosophy
                        </p>
                        <p className="mt-1 text-sm text-[#f4f6f9]">
                          Natural anatomical harmony over exaggerated distortion
                        </p>
                      </div>
                      <div>
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8a95a8]">
                          Visual Medium
                        </p>
                        <p className="mt-1 text-sm text-[#f4f6f9]">
                          Illustrative 3D sculpture & proportional symmetry study
                        </p>
                      </div>
                    </div>
                  )}

                  {idx === 1 && (
                    <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {PROCEDURES.map((proc) => (
                        <Link
                          key={proc.slug}
                          href={`/procedures/${proc.slug}`}
                          className="group rounded-xl border border-[#c5cdd9]/15 bg-[#05070b]/70 px-3 py-2.5 text-xs font-medium text-[#c5cdd9] transition hover:border-[#9ad1e6]/60 hover:text-white"
                        >
                          <span className="block truncate">{proc.title}</span>
                          <span className="font-mono-tech mt-0.5 block text-[10px] text-[#8a95a8] group-hover:text-[#9ad1e6]">
                            {proc.category}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {idx === 2 && (
                    <div className="mt-7 space-y-4 rounded-2xl border border-[#d4c0a1]/22 bg-[#05070b]/70 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={DOCTOR_PROFILE.portraitUrl}
                            alt={DOCTOR_PROFILE.displayName}
                            className="h-16 w-16 rounded-2xl border border-[#d4c0a1]/40 object-cover object-top"
                          />
                          <div>
                            <p className="text-base font-semibold text-[#f4f6f9]">
                              {DOCTOR_PROFILE.displayName}
                            </p>
                            <p className="text-xs text-[#8a95a8]">
                              FL DOH Record: {DOCTOR_PROFILE.dohLegalName}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9ad1e6]/30 bg-[#9ad1e6]/10 px-3 py-1 text-xs text-[#9ad1e6]">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          License #{DOCTOR_PROFILE.licenseNumber} Active
                        </span>
                      </div>
                      <ul className="grid gap-2 text-xs text-[#c5cdd9] sm:grid-cols-2">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#d4c0a1]" />
                          Board Certified: {DOCTOR_PROFILE.boardCertification.verifiedBoard}
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#d4c0a1]" />
                          Fellowship: Texas Heart Institute
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#d4c0a1]" />
                          Practicing Since {DOCTOR_PROFILE.yearBeganPracticing}
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#d4c0a1]" />
                          Privileges: Palm Springs General Hospital
                        </li>
                      </ul>
                      <Link
                        href="/doctor"
                        className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-[#9ad1e6] hover:text-white"
                      >
                        Inspect full Florida DOH verification dossier
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}

                  {idx === 3 && (
                    <div className="mt-7 grid gap-2.5 sm:grid-cols-5">
                      {JOURNEY_STEPS.map((st) => (
                        <div
                          key={st.step}
                          className="rounded-2xl border border-[#c5cdd9]/14 bg-[#05070b]/75 p-3"
                        >
                          <span className="font-mono-tech text-[10px] text-[#9ad1e6]">
                            {st.step}
                          </span>
                          <p className="mt-1 text-xs font-semibold text-[#f4f6f9]">
                            {st.label}
                          </p>
                          <p className="mt-1 text-[11px] leading-snug text-[#8a95a8]">
                            {st.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {idx === 4 && (
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <MagneticButton href="/consultation" variant="primary">
                        Schedule Consultation Request
                        <ArrowRight className="h-4 w-4" />
                      </MagneticButton>
                      <MagneticButton href="/contact" variant="ghost">
                        <Sparkles className="h-4 w-4" />
                        {CLINIC_INFO.phones[0].number}
                      </MagneticButton>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
