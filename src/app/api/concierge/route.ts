import { NextResponse } from "next/server";
import { z } from "zod";
import { generateConciergeReply } from "@/lib/concierge";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const ConciergeSchema = z.object({
  message: z.string().min(1).max(1000),
  lang: z.enum(["en", "es"]).optional().default("en"),
});

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`concierge:${ip}`, 30, 60_000)) {
    return NextResponse.json(
      {
        reply:
          "You have sent several requests quickly. Please pause a moment or call our Miami clinic desk at (305) 593-0056.",
        safetyEscalation: false,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = ConciergeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Message must be between 1 and 1000 characters." },
      { status: 400 }
    );
  }

  const result = generateConciergeReply(parsed.data.message, parsed.data.lang);
  return NextResponse.json(result);
}
