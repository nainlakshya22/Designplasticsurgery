import { NextResponse } from "next/server";
import { z } from "zod";
import { recordAnalyticsEvent } from "@/lib/store";

const EventSchema = z.object({
  kind: z.enum(["page_view", "cta_click"]),
  key: z.string().min(1).max(80),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = EventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    await recordAnalyticsEvent(parsed.data.kind, parsed.data.key);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
