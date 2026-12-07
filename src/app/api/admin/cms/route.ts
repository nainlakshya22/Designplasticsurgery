import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { updateCmsSettings } from "@/lib/store";
import { getClientIp } from "@/lib/rateLimit";

const CmsPatchSchema = z.object({
  heroHeadline: z.string().min(4).max(120).optional(),
  heroSubheadline: z.string().min(4).max(240).optional(),
  clinicHoursNote: z.string().min(4).max(300).optional(),
  beforeAfterGalleryEnabled: z.boolean().optional(),
  verifiedGoogleReviewsEnabled: z.boolean().optional(),
  surgeonPortraitUrl: z
    .string()
    .max(400)
    .refine(
      (val) =>
        val === "" || val.startsWith("/") || val.startsWith("https://"),
      { message: "Portrait URL must be relative (/) or https://" }
    )
    .optional(),
});

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const parsed = CmsPatchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid CMS settings." }, { status: 400 });
  }
  const cms = await updateCmsSettings(
    parsed.data,
    session.email,
    session.role,
    getClientIp(req)
  );
  return NextResponse.json({ ok: true, cms });
}
