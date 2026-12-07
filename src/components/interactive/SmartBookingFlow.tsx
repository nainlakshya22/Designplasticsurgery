"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { PROCEDURES } from "@/data/procedures";
import { CLINIC_INFO } from "@/data/verification";

interface SmartBookingFlowProps {
  defaultProcedure?: string;
}

const CONSULTATION_TYPES = [
  {
    id: "In-Person Miami Consultation",
    title: "In-Person Miami Evaluation",
    desc: "Meet at 5733 NW 7th St, Miami for physical examination & personalized planning.",
  },
  {
    id: "Virtual Pre-Screening Inquiry",
    title: "Virtual Pre-Consultation",
    desc: "Initial coordinator & educational discussion prior to an in-person clinical exam.",
  },
  {
    id: "Out-of-Town Surgical Planning",
    title: "Out-of-Town Patient Coordination",
    desc: "For traveling patients coordinating Miami stay timelines and pre-op clearance.",
  },
];

const TIME_WINDOWS = [
  "Morning Preference (9:00 AM – 12:00 PM EST)",
  "Midday Preference (12:00 PM – 2:30 PM EST)",
  "Afternoon Preference (2:30 PM – 5:00 PM EST)",
  "Flexible Weekday Availability",
];

export function SmartBookingFlow({ defaultProcedure }: SmartBookingFlowProps) {
  const [step, setStep] = useState<number>(1);
  const [consultationType, setConsultationType] = useState(
    CONSULTATION_TYPES[0].id
  );
  const [procedureInterest, setProcedureInterest] = useState(
    defaultProcedure || PROCEDURES[0].title
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTimeWindow, setPreferredTimeWindow] = useState(TIME_WINDOWS[0]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState<"en" | "es">("en");
  const [notes, setNotes] = useState("");
  const [consentPrivacy, setConsentPrivacy] = useState(false);
  const [consentMedicalNotice, setConsentMedicalNotice] = useState(false);
  const [honeypot, setHoneypot] = useState(""); // Anti-spam trap

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<{
    reference_code: string;
    preferred_date: string;
    preferred_time_window: string;
  } | null>(null);

  const minDate = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const canProceed = () => {
    if (step === 1) return Boolean(consultationType && procedureInterest);
    if (step === 2) return Boolean(preferredDate);
    if (step === 3) return Boolean(preferredTimeWindow);
    if (step === 4) {
      return (
        fullName.trim().length >= 2 &&
        /\S+@\S+\.\S+/.test(email) &&
        phone.trim().length >= 7 &&
        consentPrivacy &&
        consentMedicalNotice
      );
    }
    return true;
  };

  const handleSubmit = async () => {
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          consultation_type: consultationType,
          procedure_interest: procedureInterest,
          preferred_date: preferredDate,
          preferred_time_window: preferredTimeWindow,
          full_name: fullName,
          email,
          phone,
          preferred_language: preferredLanguage,
          notes,
          consent_privacy: consentPrivacy,
          consent_medical_notice: consentMedicalNotice,
          website_url: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit request. Please review fields.");
        setSubmitting(false);
        return;
      }
      setConfirmation(data.booking);
      setStep(6);
    } catch {
      setError(
        "Network issue submitting request. Please call (305) 593-0056 directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const stepsMeta = [
    { n: 1, label: "Type" },
    { n: 2, label: "Date" },
    { n: 3, label: "Window" },
    { n: 4, label: "Details" },
    { n: 5, label: "Review" },
    { n: 6, label: "Confirmed" },
  ];

  return (
    <div className="glass-obsidian overflow-hidden rounded-3xl border border-[#c5cdd9]/20 p-6 sm:p-10">
      {/* Stepper Header */}
      <div className="mb-8 border-b border-[#c5cdd9]/15 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#9ad1e6]">
            Smart Consultation Request • Step 0{step} / 06
          </span>
          <span className="text-xs text-[#8a95a8]">
            Coordinator confirms final appointment slot
          </span>
        </div>

        <div className="mt-5 grid grid-cols-6 gap-2">
          {stepsMeta.map((s) => (
            <div key={s.n} className="space-y-1.5">
              <div
                className={`h-1.5 rounded-full transition-all ${
                  step >= s.n ? "bg-[#9ad1e6]" : "bg-[#c5cdd9]/15"
                }`}
              />
              <span
                className={`font-mono-tech hidden text-[10px] uppercase tracking-wider sm:block ${
                  step === s.n ? "text-[#f4f6f9]" : "text-[#8a95a8]"
                }`}
              >
                0{s.n} {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* STEP 01 */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-3xl text-[#f4f6f9]">
              Step 01 — Choose Consultation Type &amp; Procedure
            </h2>
            <p className="mt-1 text-sm text-[#8a95a8]">
              Select your preferred consultation format and primary area of interest.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {CONSULTATION_TYPES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setConsultationType(t.id)}
                className={`rounded-2xl border p-5 text-left transition ${
                  consultationType === t.id
                    ? "border-[#9ad1e6] bg-[#9ad1e6]/10"
                    : "border-[#c5cdd9]/15 bg-[#05070b]/70 hover:border-[#c5cdd9]/40"
                }`}
              >
                <p className="text-sm font-semibold text-[#f4f6f9]">{t.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#8a95a8]">
                  {t.desc}
                </p>
              </button>
            ))}
          </div>

          <div>
            <label
              htmlFor="proc-select"
              className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#c5cdd9]"
            >
              Procedure of Interest
            </label>
            <select
              id="proc-select"
              value={procedureInterest}
              onChange={(e) => setProcedureInterest(e.target.value)}
              className="w-full rounded-xl border border-[#c5cdd9]/25 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
            >
              {PROCEDURES.map((p) => (
                <option key={p.slug} value={p.title}>
                  {p.title} ({p.clinicalName})
                </option>
              ))}
              <option value="General Aesthetic Consultation">
                General Aesthetic Consultation / Multiple Procedures
              </option>
            </select>
          </div>
        </div>
      )}

      {/* STEP 02 */}
      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-3xl text-[#f4f6f9]">
              Step 02 — Select Preferred Date
            </h2>
            <p className="mt-1 text-sm text-[#8a95a8]">
              Choose your preferred consultation date. Our clinic team verifies final
              surgeon &amp; suite availability directly—we never display invented real-time slots.
            </p>
          </div>

          <div className="max-w-sm">
            <label
              htmlFor="preferred-date"
              className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#c5cdd9]"
            >
              <Calendar className="h-4 w-4 text-[#9ad1e6]" />
              Preferred Date
            </label>
            <input
              id="preferred-date"
              type="date"
              min={minDate}
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full rounded-xl border border-[#c5cdd9]/25 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
            />
          </div>
        </div>
      )}

      {/* STEP 03 */}
      {step === 3 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-3xl text-[#f4f6f9]">
              Step 03 — Select Preferred Time Window
            </h2>
            <p className="mt-1 text-sm text-[#8a95a8]">
              Indicate your preferred time window in Eastern Time (Miami).
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {TIME_WINDOWS.map((win) => (
              <button
                key={win}
                type="button"
                onClick={() => setPreferredTimeWindow(win)}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-left text-sm transition ${
                  preferredTimeWindow === win
                    ? "border-[#9ad1e6] bg-[#9ad1e6]/10 text-[#f4f6f9]"
                    : "border-[#c5cdd9]/15 bg-[#05070b]/70 text-[#c5cdd9] hover:border-[#c5cdd9]/40"
                }`}
              >
                <Clock className="h-4 w-4 shrink-0 text-[#9ad1e6]" />
                <span>{win}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 04 */}
      {step === 4 && (
        <div className="space-y-5">
          <div>
            <h2 className="font-display text-3xl text-[#f4f6f9]">
              Step 04 — Contact Information
            </h2>
            <p className="mt-1 text-sm text-[#8a95a8]">
              Please provide contact details only. Do not include sensitive medical
              records in web notes.
            </p>
          </div>

          {/* Honeypot field hidden from human users */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="bk-name" className="mb-1.5 block text-xs text-[#c5cdd9]">
                Full Name *
              </label>
              <input
                id="bk-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Maria Rodriguez"
                className="w-full rounded-xl border border-[#c5cdd9]/25 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
              />
            </div>
            <div>
              <label htmlFor="bk-email" className="mb-1.5 block text-xs text-[#c5cdd9]">
                Email Address *
              </label>
              <input
                id="bk-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#c5cdd9]/25 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
              />
            </div>
            <div>
              <label htmlFor="bk-phone" className="mb-1.5 block text-xs text-[#c5cdd9]">
                Phone Number *
              </label>
              <input
                id="bk-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(305) 555-0199"
                className="w-full rounded-xl border border-[#c5cdd9]/25 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
              />
            </div>
            <div>
              <label htmlFor="bk-lang" className="mb-1.5 block text-xs text-[#c5cdd9]">
                Preferred Language
              </label>
              <select
                id="bk-lang"
                value={preferredLanguage}
                onChange={(e) =>
                  setPreferredLanguage(e.target.value as "en" | "es")
                }
                className="w-full rounded-xl border border-[#c5cdd9]/25 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="bk-notes" className="mb-1.5 block text-xs text-[#c5cdd9]">
              General Goals or Scheduling Notes (Optional)
            </label>
            <textarea
              id="bk-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Interested in learning about recovery timeframes or coordinating travel to Miami."
              className="w-full rounded-xl border border-[#c5cdd9]/25 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
            />
          </div>

          <div className="space-y-3 rounded-2xl border border-[#c5cdd9]/15 bg-[#05070b]/80 p-4 text-xs text-[#c5cdd9]">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={consentPrivacy}
                onChange={(e) => setConsentPrivacy(e.target.checked)}
                className="mt-0.5 accent-[#9ad1e6]"
              />
              <span>
                I have read and agree to the{" "}
                <Link href="/privacy-policy" className="text-[#9ad1e6] underline">
                  Privacy Policy
                </Link>{" "}
                and consent to Design Plastic Surgery contacting me regarding this
                consultation request.
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={consentMedicalNotice}
                onChange={(e) => setConsentMedicalNotice(e.target.checked)}
                className="mt-0.5 accent-[#9ad1e6]"
              />
              <span>
                I understand this request does not establish a physician-patient
                relationship, does not constitute medical advice, and that surgical
                candidacy and outcomes vary by individual.
              </span>
            </label>
          </div>
        </div>
      )}

      {/* STEP 05 */}
      {step === 5 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-3xl text-[#f4f6f9]">
              Step 05 — Review &amp; Submit Request
            </h2>
            <p className="mt-1 text-sm text-[#8a95a8]">
              Confirm your details before transmitting your consultation request.
            </p>
          </div>

          <dl className="grid gap-4 rounded-2xl border border-[#c5cdd9]/15 bg-[#05070b]/80 p-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-mono-tech text-[10px] uppercase text-[#8a95a8]">
                Consultation Type
              </dt>
              <dd className="mt-1 text-[#f4f6f9]">{consultationType}</dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10px] uppercase text-[#8a95a8]">
                Procedure Interest
              </dt>
              <dd className="mt-1 text-[#9ad1e6]">{procedureInterest}</dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10px] uppercase text-[#8a95a8]">
                Preferred Date &amp; Window
              </dt>
              <dd className="mt-1 text-[#f4f6f9]">
                {preferredDate} • {preferredTimeWindow}
              </dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10px] uppercase text-[#8a95a8]">
                Contact
              </dt>
              <dd className="mt-1 text-[#f4f6f9]">
                {fullName} ({phone} • {email})
              </dd>
            </div>
          </dl>

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-red-400/40 bg-red-950/30 p-3 text-xs text-red-200">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>
      )}

      {/* STEP 06 */}
      {step === 6 && confirmation && (
        <div className="space-y-6 py-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#9ad1e6]/40 bg-[#9ad1e6]/12 text-[#9ad1e6]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#d4c0a1]">
              Request Logged • Ref {confirmation.reference_code}
            </span>
            <h2 className="font-display mt-2 text-3xl text-[#f4f6f9] sm:text-4xl">
              Step 06 — Consultation Request Received
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#c5cdd9]">
              Our Miami coordinator team has received your consultation request for{" "}
              <strong className="text-white">{procedureInterest}</strong> (preferred
              date: {confirmation.preferred_date}). A team member will contact you
              directly to confirm final appointment timing.
            </p>
          </div>
          <div className="mx-auto flex max-w-md flex-col gap-2 rounded-2xl border border-[#c5cdd9]/15 bg-[#05070b]/80 p-4 text-xs text-[#8a95a8]">
            <div className="flex items-center justify-center gap-2 text-[#f4f6f9]">
              <ShieldCheck className="h-4 w-4 text-[#9ad1e6]" />
              <span>Clinic Address: {CLINIC_INFO.address.formatted}</span>
            </div>
            <span>Direct Clinic Desk: {CLINIC_INFO.phones[0].number}</span>
          </div>
        </div>
      )}

      {/* Navigation Controls */}
      {step < 6 && (
        <div className="mt-8 flex items-center justify-between border-t border-[#c5cdd9]/15 pt-6">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#c5cdd9]/25 px-5 py-2.5 text-xs font-medium text-[#c5cdd9] transition hover:border-[#c5cdd9] disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </button>

          {step < 5 ? (
            <button
              type="button"
              disabled={!canProceed()}
              onClick={() => setStep((s) => Math.min(5, s + 1))}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f6f9] px-6 py-2.5 text-xs font-semibold text-[#05070b] transition hover:bg-[#9ad1e6] disabled:opacity-35"
            >
              Continue
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-full bg-[#9ad1e6] px-7 py-3 text-xs font-semibold text-[#05070b] transition hover:bg-white disabled:opacity-50"
            >
              <UserCheck className="h-4 w-4" />
              {submitting ? "Submitting Request..." : "Submit Consultation Request"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
