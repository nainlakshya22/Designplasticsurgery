"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { PROCEDURES } from "@/data/procedures";

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [procedureInterest, setProcedureInterest] = useState("General Inquiry");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          email,
          phone,
          procedure_interest: procedureInterest,
          subject,
          message,
          website_url: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please review all required fields.");
      } else {
        setSent(true);
      }
    } catch {
      setError("Network error. Please call (305) 593-0056.");
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="glass-obsidian rounded-3xl p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#9ad1e6]" />
        <h3 className="font-display mt-3 text-3xl text-[#f4f6f9]">
          Inquiry Delivered
        </h3>
        <p className="mt-2 text-sm text-[#c5cdd9]">
          Thank you for reaching out to Design Plastic Surgery. Our Miami team
          will follow up via your preferred contact details.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="glass-obsidian space-y-4 rounded-3xl p-7 sm:p-9">
      <h2 className="font-display text-3xl text-[#f4f6f9]">
        Send a Direct Clinic Inquiry
      </h2>
      <p className="text-xs text-[#8a95a8]">
        Please avoid submitting sensitive protected medical details over web forms.
      </p>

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
          <label htmlFor="cf-name" className="mb-1.5 block text-xs text-[#c5cdd9]">
            Full Name *
          </label>
          <input
            id="cf-name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-[#c5cdd9]/20 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
          />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-xs text-[#c5cdd9]">
            Email *
          </label>
          <input
            id="cf-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-[#c5cdd9]/20 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
          />
        </div>
        <div>
          <label htmlFor="cf-phone" className="mb-1.5 block text-xs text-[#c5cdd9]">
            Phone
          </label>
          <input
            id="cf-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-[#c5cdd9]/20 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
          />
        </div>
        <div>
          <label htmlFor="cf-proc" className="mb-1.5 block text-xs text-[#c5cdd9]">
            Topic / Procedure
          </label>
          <select
            id="cf-proc"
            value={procedureInterest}
            onChange={(e) => setProcedureInterest(e.target.value)}
            className="w-full rounded-xl border border-[#c5cdd9]/20 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
          >
            <option value="General Inquiry">General Clinic Inquiry</option>
            {PROCEDURES.map((p) => (
              <option key={p.slug} value={p.title}>
                {p.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="cf-subject" className="mb-1.5 block text-xs text-[#c5cdd9]">
          Subject *
        </label>
        <input
          id="cf-subject"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g., Consultation scheduling inquiry"
          className="w-full rounded-xl border border-[#c5cdd9]/20 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
        />
      </div>

      <div>
        <label htmlFor="cf-msg" className="mb-1.5 block text-xs text-[#c5cdd9]">
          Message *
        </label>
        <textarea
          id="cf-msg"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-[#c5cdd9]/20 bg-[#05070b] px-4 py-3 text-sm text-[#f4f6f9]"
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-400/40 bg-red-950/30 p-3 text-xs text-red-200">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 rounded-full bg-[#f4f6f9] px-7 py-3 text-xs font-semibold text-[#05070b] transition hover:bg-[#9ad1e6] disabled:opacity-50"
      >
        <Send className="h-3.5 w-3.5" />
        {submitting ? "Sending..." : "Submit Inquiry"}
      </button>
    </form>
  );
}
