import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  getAdminSession,
  signAdminToken,
  verifyAdminCredentials,
} from "@/lib/auth";
import { recordAuditLog } from "@/lib/store";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
});

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`admin-login:${ip}`, 10, 60_000)) {
    return NextResponse.json(
      { error: "Too many login attempts. Wait 60 seconds." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = LoginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Valid email and password required." },
      { status: 400 }
    );
  }

  const check = verifyAdminCredentials(parsed.data.email, parsed.data.password);
  if (!check.valid) {
    await recordAuditLog(
      parsed.data.email,
      "Unknown",
      "ADMIN_LOGIN_FAILED",
      "Invalid credentials",
      ip
    );
    return NextResponse.json(
      { error: "Invalid staff credentials." },
      { status: 401 }
    );
  }

  const exp = Date.now() + 1000 * 60 * 60 * 8; // 8 hours
  const token = signAdminToken({
    email: parsed.data.email,
    role: check.role,
    exp,
  });

  await recordAuditLog(
    parsed.data.email,
    check.role,
    "ADMIN_LOGIN_SUCCESS",
    "Admin Command Center Session",
    ip
  );

  const isHttps =
    req.headers.get("x-forwarded-proto") === "https" ||
    new URL(req.url).protocol === "https:";

  const res = NextResponse.json({ ok: true, role: check.role });
  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return res;
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  const ip = getClientIp(req);
  if (session) {
    await recordAuditLog(
      session.email,
      session.role,
      "ADMIN_LOGOUT",
      "Session terminated",
      ip
    );
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}
