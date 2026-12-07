import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { updateConsultationStatus } from "@/lib/store";
import { getClientIp } from "@/lib/rateLimit";

const PatchSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["new", "reviewing", "contacted", "scheduled", "archived"]),
});

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const parsed = PatchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
  }
  const ok = await updateConsultationStatus(
    parsed.data.id,
    parsed.data.status,
    session.email,
    session.role,
    getClientIp(req)
  );
  return NextResponse.json({ ok });
}
