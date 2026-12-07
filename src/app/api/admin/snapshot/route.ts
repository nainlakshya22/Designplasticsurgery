import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAdminSnapshot } from "@/lib/store";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const snapshot = await getAdminSnapshot();
  return NextResponse.json({
    session: { email: session.email, role: session.role },
    ...snapshot,
  });
}
