import { NextResponse } from "next/server";
import { z } from "zod";
import { createConsultation } from "@/lib/store";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const BookingSchema = z.object({
  consultation_type: z.string().min(3).max(120),
  procedure_interest: z.string().min(2).max(120),
  preferred_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  preferred_time_window: z.string().min(3).max(100),
  full_name: z.string().min(2).max(120),
  email: z.string().email().max(160),
  phone: z.string().min(7).max(40),
  preferred_language: z.enum(["en", "es"]).default("en"),
  notes: z.string().max(1200).optional().default(""),
  consent_privacy: z.literal(true),
  consent_medical_notice: z.literal(true),
  website_url: z.string().optional().default(""), // honeypot
});

async function notifyClinicEmail(subject: string, html: string) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CLINIC_NOTIFICATION_EMAIL?.trim() || "info@designplasticsurgery.com";
  if (!apiKey) return;
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Design Plastic Surgery Web <noreply@designplasticsurgery.com>",
        to: [to],
        subject,
        html,
      }),
    });
  } catch {
    // Non-fatal notification failure
  }
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`booking:${ip}`, 8, 60_000)) {
    return NextResponse.json(
      { error: "Too many booking requests. Please wait a minute or call (305) 593-0056." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = BookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please verify all required fields and consent checkboxes." },
      { status: 400 }
    );
  }

  // Honeypot check
  if (parsed.data.website_url.trim().length > 0) {
    return NextResponse.json({ ok: true, booking: { reference_code: "DPS-FILTERED" } });
  }

  // Server-side future-date guard
  const todayStr = new Date().toISOString().split("T")[0];
  if (parsed.data.preferred_date < todayStr) {
    return NextResponse.json(
      { error: "Preferred consultation date must be today or in the future." },
      { status: 400 }
    );
  }

  const cleanData = {
    consultation_type: parsed.data.consultation_type,
    procedure_interest: parsed.data.procedure_interest,
    preferred_date: parsed.data.preferred_date,
    preferred_time_window: parsed.data.preferred_time_window,
    full_name: parsed.data.full_name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    preferred_language: parsed.data.preferred_language,
    notes: parsed.data.notes,
    consent_privacy: parsed.data.consent_privacy,
    consent_medical_notice: parsed.data.consent_medical_notice,
  };
  const booking = await createConsultation(cleanData);

  await notifyClinicEmail(
    `New Consultation Request (${booking.reference_code}) — ${booking.procedure_interest}`,
    `<p>Reference: <strong>${booking.reference_code}</strong></p>
     <p>Type: ${booking.consultation_type}</p>
     <p>Procedure: ${booking.procedure_interest}</p>
     <p>Preferred Date: ${booking.preferred_date} (${booking.preferred_time_window})</p>
     <p>Patient: ${booking.full_name} — ${booking.phone} — ${booking.email}</p>`
  );

  return NextResponse.json(
    {
      ok: true,
      booking: {
        reference_code: booking.reference_code,
        preferred_date: booking.preferred_date,
        preferred_time_window: booking.preferred_time_window,
      },
    },
    { status: 201 }
  );
}
