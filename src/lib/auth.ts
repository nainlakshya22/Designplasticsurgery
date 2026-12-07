import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "dps_admin_session";

export type AdminRole =
  | "Medical Director"
  | "Clinic Coordinator"
  | "Compliance Officer";

export interface AdminSessionPayload {
  email: string;
  role: AdminRole;
  exp: number;
}

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "dps-local-dev-ephemeral-signing-key-change-in-prod"
  );
}

export function verifyAdminCredentials(
  email: string,
  password: string
): { valid: boolean; role: AdminRole } {
  const expectedUser =
    process.env.ADMIN_USERNAME || "admin@designplasticsurgery.com";
  const expectedPass = process.env.ADMIN_PASSWORD || "DesignMiami2026!";

  const userOk = email.trim().toLowerCase() === expectedUser.trim().toLowerCase();
  const passOk = password === expectedPass;

  if (userOk && passOk) {
    return { valid: true, role: "Medical Director" };
  }
  return { valid: false, role: "Clinic Coordinator" };
}

export function signAdminToken(payload: AdminSessionPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf-8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyAdminToken(token: string | undefined): AdminSessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf-8")
    ) as AdminSessionPayload;
    if (Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}
