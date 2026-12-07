import { NextResponse } from "next/server";
import { z } from "zod";
import { createInquiry } from "@/lib/store";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const ContactSchema = z.object({
  full_name: z.string().min(2).max(120),
  email: z.string().email().max(160),
  phone: z.string().max(40).optional().default(""),
  procedure_interest: z.string().max(120).optional().default("General"),
  subject: z.string().min(2).max(160),
  message: z.string().min(5).max(2000),
  website_url: z.string().optional().default(""),
});

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`contact:${ip}`, 10, 60_000)) {
    return NextResponse.json(
      { error: "Rate limit reached. Please try again shortly." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = ContactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please provide valid name, email, subject, and message." },
      { status: 400 }
    );
  }

  if (parsed.data.website_url.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const record = await createInquiry({
    full_name: parsed.data.full_name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    procedure_interest: parsed.data.procedure_interest,
    subject: parsed.data.subject,
    message: parsed.data.message,
    channel: "contact_form",
  });

  return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
}
