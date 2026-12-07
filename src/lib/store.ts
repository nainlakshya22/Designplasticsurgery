import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { getSupabaseAdmin } from "./supabase";
import {
  ASSET_REGISTER,
  AssetRegisterEntry,
  VERIFICATION_TABLE,
  VerificationRecord,
} from "@/data/verification";

export type ConsultationStatus =
  | "new"
  | "reviewing"
  | "contacted"
  | "scheduled"
  | "archived";

export interface ConsultationRecord {
  id: string;
  reference_code: string;
  consultation_type: string;
  procedure_interest: string;
  preferred_date: string;
  preferred_time_window: string;
  full_name: string;
  email: string;
  phone: string;
  preferred_language: string;
  notes: string;
  consent_privacy: boolean;
  consent_medical_notice: boolean;
  status: ConsultationStatus;
  ai_summary: string;
  ai_priority: string;
  source: string;
  created_at: string;
  updated_at: string;
}

export interface InquiryRecord {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  subject: string;
  procedure_interest: string;
  message: string;
  channel: "contact_form" | "ai_concierge";
  status: "new" | "in_progress" | "resolved" | "archived";
  ai_category: string;
  ai_suggested_reply: string;
  created_at: string;
}

export interface AuditLogRecord {
  id: string;
  actor: string;
  role: string;
  action: string;
  target: string;
  ip_address: string;
  created_at: string;
}

export interface CmsSettings {
  heroHeadline: string;
  heroSubheadline: string;
  clinicHoursNote: string;
  beforeAfterGalleryEnabled: boolean;
  verifiedGoogleReviewsEnabled: boolean;
  surgeonPortraitUrl: string;
  updatedAt: string;
}

interface LocalStoreShape {
  consultations: ConsultationRecord[];
  inquiries: InquiryRecord[];
  audit_logs: AuditLogRecord[];
  assets: AssetRegisterEntry[];
  verifications: VerificationRecord[];
  cms: CmsSettings;
  analytics: {
    pageViews: Record<string, number>;
    ctaClicks: Record<string, number>;
  };
}

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "dps-clinic-data")
  : path.join(process.cwd(), ".data");
const STORE_PATH = path.join(DATA_DIR, "clinic-store.json");

let memoryFallbackStore: LocalStoreShape | null = null;

const DEFAULT_CMS: CmsSettings = {
  heroHeadline: "THE ART OF REFINED BEAUTY.",
  heroSubheadline:
    "Advanced Aesthetic Care. Thoughtful Precision. Personalized Results.",
  clinicHoursNote:
    "Monday – Friday consultation requests reviewed by our Miami coordinator team. Please call (305) 593-0056 to confirm daily surgical hours.",
  beforeAfterGalleryEnabled: false,
  verifiedGoogleReviewsEnabled: false,
  surgeonPortraitUrl: "/images/clinic/dr-fernando-j-lora.jpg",
  updatedAt: new Date().toISOString(),
};

function defaultStore(): LocalStoreShape {
  return {
    consultations: [],
    inquiries: [],
    audit_logs: [
      {
        id: crypto.randomUUID(),
        actor: "system",
        role: "Compliance Engine",
        action: "VERIFICATION_AUDIT_INITIALIZED",
        target: "FL DOH #ME45837 & Clinic Asset Register",
        ip_address: "127.0.0.1",
        created_at: new Date().toISOString(),
      },
    ],
    assets: ASSET_REGISTER,
    verifications: VERIFICATION_TABLE,
    cms: DEFAULT_CMS,
    analytics: {
      pageViews: {
        "/": 1,
        "/procedures": 0,
        "/doctor": 0,
        "/consultation": 0,
      },
      ctaClicks: {
        explore_procedures: 0,
        request_consultation: 0,
        ai_concierge_open: 0,
      },
    },
  };
}

async function readLocalStore(): Promise<LocalStoreShape> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LocalStoreShape>;
    const base = defaultStore();
    const resolved: LocalStoreShape = {
      consultations: parsed.consultations ?? base.consultations,
      inquiries: parsed.inquiries ?? base.inquiries,
      audit_logs: parsed.audit_logs ?? base.audit_logs,
      assets: parsed.assets ?? base.assets,
      verifications: parsed.verifications ?? base.verifications,
      cms: { ...base.cms, ...(parsed.cms ?? {}) },
      analytics: parsed.analytics ?? base.analytics,
    };
    memoryFallbackStore = resolved;
    return resolved;
  } catch {
    if (memoryFallbackStore) return memoryFallbackStore;
    const fresh = defaultStore();
    memoryFallbackStore = fresh;
    await writeLocalStore(fresh);
    return fresh;
  }
}

async function writeLocalStore(data: LocalStoreShape): Promise<void> {
  memoryFallbackStore = data;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch {
    // Read-only serverless filesystem fallback: keep state safely in memoryFallbackStore
  }
}

function summarizeIntake(
  procedure: string,
  consultationType: string,
  notes: string
): { summary: string; priority: string } {
  const cleanNotes = notes.trim();
  const hasTravel = /travel|out of town|fly|miami|hotel/i.test(cleanNotes);
  const hasRevision = /revision|previous|prior surgery/i.test(cleanNotes);
  const priority = hasRevision || hasTravel ? "priority_review" : "standard";
  const summary = `${consultationType} request for ${procedure}${
    hasTravel ? " (out-of-area travel coordination noted)" : ""
  }${hasRevision ? " (prior surgical history mentioned — surgeon pre-review advised)" : ""}.${
    cleanNotes ? ` Patient note excerpt: "${cleanNotes.slice(0, 120)}"` : ""
  }`;
  return { summary, priority };
}

function classifyInquiry(
  subject: string,
  message: string,
  procedure: string
): { category: string; suggestedReply: string } {
  const combined = `${subject} ${message}`.toLowerCase();
  if (/price|cost|quote|financ|fee/i.test(combined)) {
    return {
      category: "pricing_and_consultation",
      suggestedReply: `Thank you for contacting Design Plastic Surgery. Personalized surgical planning and fee estimates for ${procedure} are determined after an individual evaluation with Dr. Fernando J. Lora. Please call (305) 593-0056 or request a consultation online so our Miami coordinator can arrange your visit.`,
    };
  }
  if (/recover|swelling|pain|post-op|garment|heal/i.test(combined)) {
    return {
      category: "recovery_education",
      suggestedReply:
        "Thank you for reaching out. General recovery timelines vary by individual anatomy and procedure scope. If you are an existing post-operative patient with acute medical concerns, please call our clinic directly at (305) 593-0056 or seek urgent medical evaluation.",
    };
  }
  if (/spanish|español|habla/i.test(combined)) {
    return {
      category: "bilingual_coordination",
      suggestedReply:
        "Gracias por comunicarse con Design Plastic Surgery en Miami. Nuestro equipo de coordinación puede asistirle con su solicitud de consulta llamando al (305) 593-0056 o por correo a info@designplasticsurgery.com.",
    };
  }
  return {
    category: "general_consultation",
    suggestedReply: `Thank you for your inquiry regarding ${procedure}. Our Miami clinic team at 5733 NW 7th St will review your message and follow up using your preferred contact method.`,
  };
}

export async function createConsultation(input: {
  consultation_type: string;
  procedure_interest: string;
  preferred_date: string;
  preferred_time_window: string;
  full_name: string;
  email: string;
  phone: string;
  preferred_language: string;
  notes: string;
  consent_privacy: boolean;
  consent_medical_notice: boolean;
  source?: string;
}): Promise<ConsultationRecord> {
  const now = new Date().toISOString();
  const ref = `DPS-${Date.now().toString(36).toUpperCase().slice(-6)}-${crypto
    .randomBytes(2)
    .toString("hex")
    .toUpperCase()}`;
  const ai = summarizeIntake(
    input.procedure_interest,
    input.consultation_type,
    input.notes
  );

  const record: ConsultationRecord = {
    id: crypto.randomUUID(),
    reference_code: ref,
    consultation_type: input.consultation_type,
    procedure_interest: input.procedure_interest,
    preferred_date: input.preferred_date,
    preferred_time_window: input.preferred_time_window,
    full_name: input.full_name,
    email: input.email,
    phone: input.phone,
    preferred_language: input.preferred_language,
    notes: input.notes,
    consent_privacy: input.consent_privacy,
    consent_medical_notice: input.consent_medical_notice,
    status: "new",
    ai_summary: ai.summary,
    ai_priority: ai.priority,
    source: input.source ?? "web_booking",
    created_at: now,
    updated_at: now,
  };

  const sb = getSupabaseAdmin();
  if (sb) {
    const { error } = await sb.from("consultations").insert(record);
    if (error) {
      console.error("[Supabase] consultation insert fallback:", error.message);
    } else {
      return record;
    }
  }

  const store = await readLocalStore();
  store.consultations.unshift(record);
  await writeLocalStore(store);
  return record;
}

export async function createInquiry(input: {
  full_name: string;
  email: string;
  phone: string;
  subject: string;
  procedure_interest: string;
  message: string;
  channel: "contact_form" | "ai_concierge";
}): Promise<InquiryRecord> {
  const ai = classifyInquiry(
    input.subject,
    input.message,
    input.procedure_interest
  );
  const record: InquiryRecord = {
    id: crypto.randomUUID(),
    full_name: input.full_name,
    email: input.email,
    phone: input.phone,
    subject: input.subject,
    procedure_interest: input.procedure_interest,
    message: input.message,
    channel: input.channel,
    status: "new",
    ai_category: ai.category,
    ai_suggested_reply: ai.suggestedReply,
    created_at: new Date().toISOString(),
  };

  const sb = getSupabaseAdmin();
  if (sb) {
    const { error } = await sb.from("inquiries").insert(record);
    if (!error) return record;
    console.error("[Supabase] inquiry insert fallback:", error.message);
  }

  const store = await readLocalStore();
  store.inquiries.unshift(record);
  await writeLocalStore(store);
  return record;
}

export async function getAdminSnapshot() {
  const sb = getSupabaseAdmin();
  const local = await readLocalStore();

  if (sb) {
    try {
      const [cRes, iRes, aRes] = await Promise.all([
        sb
          .from("consultations")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(100),
        sb
          .from("inquiries")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(100),
        sb
          .from("audit_logs")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(50),
      ]);
      return {
        storageMode: "supabase" as const,
        consultations: (cRes.data as ConsultationRecord[] | null) ?? local.consultations,
        inquiries: (iRes.data as InquiryRecord[] | null) ?? local.inquiries,
        auditLogs: (aRes.data as AuditLogRecord[] | null) ?? local.audit_logs,
        assets: local.assets,
        verifications: local.verifications,
        cms: local.cms,
        analytics: local.analytics,
      };
    } catch {
      // Fallback safely
    }
  }

  return {
    storageMode: "local_file" as const,
    consultations: local.consultations,
    inquiries: local.inquiries,
    auditLogs: local.audit_logs,
    assets: local.assets,
    verifications: local.verifications,
    cms: local.cms,
    analytics: local.analytics,
  };
}

export async function updateConsultationStatus(
  id: string,
  status: ConsultationStatus,
  actor: string,
  role: string,
  ip: string
): Promise<boolean> {
  const sb = getSupabaseAdmin();
  if (sb) {
    const { error } = await sb
      .from("consultations")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (!error) {
      await recordAuditLog(actor, role, "UPDATE_CONSULTATION_STATUS", `${id} -> ${status}`, ip);
      return true;
    }
  }

  const store = await readLocalStore();
  const item = store.consultations.find((c) => c.id === id);
  if (!item) return false;
  item.status = status;
  item.updated_at = new Date().toISOString();
  store.audit_logs.unshift({
    id: crypto.randomUUID(),
    actor,
    role,
    action: "UPDATE_CONSULTATION_STATUS",
    target: `${item.reference_code} -> ${status}`,
    ip_address: ip,
    created_at: new Date().toISOString(),
  });
  await writeLocalStore(store);
  return true;
}

export async function updateInquiryStatus(
  id: string,
  status: InquiryRecord["status"],
  actor: string,
  role: string,
  ip: string
): Promise<boolean> {
  const sb = getSupabaseAdmin();
  if (sb) {
    const { error } = await sb.from("inquiries").update({ status }).eq("id", id);
    if (!error) {
      await recordAuditLog(actor, role, "UPDATE_INQUIRY_STATUS", `${id} -> ${status}`, ip);
      return true;
    }
  }

  const store = await readLocalStore();
  const item = store.inquiries.find((i) => i.id === id);
  if (!item) return false;
  item.status = status;
  store.audit_logs.unshift({
    id: crypto.randomUUID(),
    actor,
    role,
    action: "UPDATE_INQUIRY_STATUS",
    target: `${item.subject} -> ${status}`,
    ip_address: ip,
    created_at: new Date().toISOString(),
  });
  await writeLocalStore(store);
  return true;
}

export async function updateCmsSettings(
  patch: Partial<CmsSettings>,
  actor: string,
  role: string,
  ip: string
): Promise<CmsSettings> {
  const store = await readLocalStore();
  store.cms = {
    ...store.cms,
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  store.audit_logs.unshift({
    id: crypto.randomUUID(),
    actor,
    role,
    action: "UPDATE_CMS_SETTINGS",
    target: Object.keys(patch).join(", "),
    ip_address: ip,
    created_at: new Date().toISOString(),
  });
  await writeLocalStore(store);
  return store.cms;
}

export async function getCmsSettings(): Promise<CmsSettings> {
  const store = await readLocalStore();
  return store.cms;
}

export async function recordAnalyticsEvent(
  kind: "page_view" | "cta_click",
  key: string
): Promise<void> {
  const store = await readLocalStore();
  if (kind === "page_view") {
    store.analytics.pageViews[key] = (store.analytics.pageViews[key] ?? 0) + 1;
  } else {
    store.analytics.ctaClicks[key] = (store.analytics.ctaClicks[key] ?? 0) + 1;
  }
  await writeLocalStore(store);
}

export async function recordAuditLog(
  actor: string,
  role: string,
  action: string,
  target: string,
  ip: string
): Promise<void> {
  const entry: AuditLogRecord = {
    id: crypto.randomUUID(),
    actor,
    role,
    action,
    target,
    ip_address: ip,
    created_at: new Date().toISOString(),
  };

  const sb = getSupabaseAdmin();
  if (sb) {
    await sb.from("audit_logs").insert(entry);
  }

  const store = await readLocalStore();
  store.audit_logs.unshift(entry);
  store.audit_logs = store.audit_logs.slice(0, 120);
  await writeLocalStore(store);
}
