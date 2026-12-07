"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Activity,
  BarChart3,
  Bot,
  CalendarClock,
  Check,
  Copy,
  FileText,
  LayoutDashboard,
  LogOut,
  Search,
  Shield,
  Users,
} from "lucide-react";
import type {
  AuditLogRecord,
  CmsSettings,
  ConsultationRecord,
  ConsultationStatus,
  InquiryRecord,
} from "@/lib/store";
import type { AssetRegisterEntry, VerificationRecord } from "@/data/verification";

type TabId =
  | "overview"
  | "crm"
  | "appointments"
  | "content"
  | "ai"
  | "analytics"
  | "security";

interface AdminSnapshot {
  session: { email: string; role: string };
  storageMode: "supabase" | "local_file";
  consultations: ConsultationRecord[];
  inquiries: InquiryRecord[];
  auditLogs: AuditLogRecord[];
  assets: AssetRegisterEntry[];
  verifications: VerificationRecord[];
  cms: CmsSettings;
  analytics: {
    pageViews: Record<string, number>;
    ctaClicks: Record<string, number>;
  };
}

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "crm", label: "CRM & Leads", icon: Users },
  { id: "appointments", label: "Appointments", icon: CalendarClock },
  { id: "content", label: "Content & Compliance", icon: FileText },
  { id: "ai", label: "AI Intelligence", icon: Bot },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "security", label: "Security & Audit", icon: Shield },
];

export function AdminCommandCenter({
  initialData,
}: {
  initialData: AdminSnapshot;
}) {
  const router = useRouter();
  const [data, setData] = useState<AdminSnapshot>(initialData);
  const [tab, setTab] = useState<TabId>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [cmsDraft, setCmsDraft] = useState<CmsSettings>(initialData.cms);
  const [savingCms, setSavingCms] = useState(false);

  const reloadSnapshot = async () => {
    const res = await fetch("/api/admin/snapshot");
    if (res.ok) {
      const fresh = await res.json();
      setData(fresh);
      setCmsDraft(fresh.cms);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.refresh();
  };

  const updateBookingStatus = async (id: string, status: ConsultationStatus) => {
    await fetch("/api/admin/consultations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    await reloadSnapshot();
  };

  const updateLeadStatus = async (id: string, status: InquiryRecord["status"]) => {
    await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    await reloadSnapshot();
  };

  const saveCms = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingCms(true);
    await fetch("/api/admin/cms", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cmsDraft),
    });
    setSavingCms(false);
    await reloadSnapshot();
  };

  const copyReply = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const filteredInquiries = data.inquiries.filter((inq) => {
    const matchesQ = `${inq.full_name} ${inq.email} ${inq.subject} ${inq.procedure_interest}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || inq.status === statusFilter;
    return matchesQ && matchesStatus;
  });

  const totalViews = Object.values(data.analytics.pageViews).reduce(
    (a, b) => a + b,
    0
  );
  const totalCtas = Object.values(data.analytics.ctaClicks).reduce(
    (a, b) => a + b,
    0
  );

  return (
    <div className="min-h-screen bg-[#05070b] text-[#f4f6f9]">
      {/* Top Bar */}
      <header className="border-b border-[#c5cdd9]/15 bg-[#12161f] px-6 py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#9ad1e6]/40 bg-[#05070b] text-[#9ad1e6]">
              <Activity className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9ad1e6]">
                Design Plastic Surgery • Admin Command Center
              </p>
              <p className="text-xs text-[#c5cdd9]">
                Signed in as {data.session.email} ({data.session.role}) • Storage:{" "}
                <span className="text-[#9ad1e6]">{data.storageMode}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-lg border border-[#c5cdd9]/20 px-3.5 py-2 text-xs text-[#c5cdd9] hover:border-[#9ad1e6] hover:text-white"
            >
              View Public Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-400/30 bg-red-950/30 px-3.5 py-2 text-xs text-red-200 hover:bg-red-950/60"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-8 lg:grid-cols-12">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <nav className="space-y-1.5 rounded-2xl border border-[#c5cdd9]/15 bg-[#12161f] p-3">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-xs font-medium transition ${
                    active
                      ? "bg-[#9ad1e6] text-[#05070b]"
                      : "text-[#c5cdd9] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <main className="space-y-6 lg:col-span-9">
          {/* OVERVIEW */}
          {tab === "overview" && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    label: "Consultation Requests",
                    value: data.consultations.length,
                    sub: `${data.consultations.filter((c) => c.status === "new").length} awaiting review`,
                  },
                  {
                    label: "CRM Inquiries",
                    value: data.inquiries.length,
                    sub: `${data.inquiries.filter((i) => i.status === "new").length} new messages`,
                  },
                  {
                    label: "Tracked CTA Actions",
                    value: totalCtas,
                    sub: `${totalViews} page telemetry hits`,
                  },
                  {
                    label: "Verified Audit Items",
                    value: data.verifications.length,
                    sub: "FL DOH #ME45837 active",
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-[#c5cdd9]/15 bg-[#12161f] p-5"
                  >
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8a95a8]">
                      {kpi.label}
                    </p>
                    <p className="mt-2 text-3xl font-semibold text-[#9ad1e6]">
                      {kpi.value}
                    </p>
                    <p className="mt-1 text-xs text-[#c5cdd9]">{kpi.sub}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-[#c5cdd9]/15 bg-[#12161f] p-6">
                <h2 className="text-sm font-semibold text-[#f4f6f9]">
                  Recent Consultation Activity
                </h2>
                {data.consultations.length === 0 ? (
                  <p className="mt-3 text-xs text-[#8a95a8]">
                    No consultation requests submitted yet. Test the 6-step
                    booking flow on /consultation to see live records appear here.
                  </p>
                ) : (
                  <div className="mt-4 space-y-2.5">
                    {data.consultations.slice(0, 5).map((c) => (
                      <div
                        key={c.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#c5cdd9]/12 bg-[#05070b] px-4 py-3 text-xs"
                      >
                        <div>
                          <span className="font-mono-tech text-[#9ad1e6]">
                            {c.reference_code}
                          </span>{" "}
                          — <strong className="text-white">{c.full_name}</strong> (
                          {c.procedure_interest})
                        </div>
                        <span className="rounded-full border border-[#9ad1e6]/30 px-2.5 py-0.5 text-[10px] uppercase text-[#9ad1e6]">
                          {c.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* CRM & LEADS */}
          {tab === "crm" && (
            <div className="space-y-4 rounded-2xl border border-[#c5cdd9]/15 bg-[#12161f] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-semibold">CRM &amp; Lead Inquiries</h2>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8a95a8]" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter leads..."
                      className="rounded-lg border border-[#c5cdd9]/20 bg-[#05070b] py-1.5 pl-8 pr-3 text-xs text-white"
                    />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-lg border border-[#c5cdd9]/20 bg-[#05070b] px-3 py-1.5 text-xs text-white"
                  >
                    <option value="all">All Statuses</option>
                    <option value="new">New</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              {filteredInquiries.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#8a95a8]">
                  No contact inquiries matching filters yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {filteredInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="rounded-xl border border-[#c5cdd9]/12 bg-[#05070b] p-4 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-semibold text-white">
                            {inq.full_name}
                          </span>{" "}
                          <span className="text-[#8a95a8]">
                            ({inq.email} {inq.phone && `• ${inq.phone}`})
                          </span>
                        </div>
                        <select
                          value={inq.status}
                          onChange={(e) =>
                            updateLeadStatus(
                              inq.id,
                              e.target.value as InquiryRecord["status"]
                            )
                          }
                          className="rounded-lg border border-[#9ad1e6]/30 bg-[#12161f] px-2.5 py-1 text-[11px] text-[#9ad1e6]"
                        >
                          <option value="new">New</option>
                          <option value="in_progress">In Progress</option>
                          <option value="resolved">Resolved</option>
                          <option value="archived">Archived</option>
                        </select>
                      </div>
                      <p className="mt-2 font-medium text-[#9ad1e6]">
                        {inq.subject} ({inq.procedure_interest})
                      </p>
                      <p className="mt-1 text-[#c5cdd9]">{inq.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* APPOINTMENTS */}
          {tab === "appointments" && (
            <div className="rounded-2xl border border-[#c5cdd9]/15 bg-[#12161f] p-6">
              <h2 className="text-base font-semibold">
                Consultation Requests &amp; Scheduling Queue
              </h2>
              {data.consultations.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#8a95a8]">
                  No consultation bookings recorded yet.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {data.consultations.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-xl border border-[#c5cdd9]/12 bg-[#05070b] p-4 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-mono-tech text-[#9ad1e6]">
                            {c.reference_code}
                          </span>{" "}
                          • <strong className="text-white">{c.full_name}</strong>
                        </div>
                        <select
                          value={c.status}
                          onChange={(e) =>
                            updateBookingStatus(
                              c.id,
                              e.target.value as ConsultationStatus
                            )
                          }
                          className="rounded-lg border border-[#9ad1e6]/30 bg-[#12161f] px-2.5 py-1 text-[11px] text-[#9ad1e6]"
                        >
                          <option value="new">New</option>
                          <option value="reviewing">Reviewing</option>
                          <option value="contacted">Contacted</option>
                          <option value="scheduled">Scheduled</option>
                          <option value="archived">Archived</option>
                        </select>
                      </div>
                      <p className="mt-2 text-[#c5cdd9]">
                        {c.consultation_type} •{" "}
                        <strong className="text-white">
                          {c.procedure_interest}
                        </strong>{" "}
                        • Preferred: {c.preferred_date} ({c.preferred_time_window})
                      </p>
                      <p className="mt-1 text-[#8a95a8]">
                        Contact: {c.phone} • {c.email} • Language:{" "}
                        {c.preferred_language.toUpperCase()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* CONTENT & COMPLIANCE */}
          {tab === "content" && (
            <div className="space-y-6">
              <form
                onSubmit={saveCms}
                className="space-y-4 rounded-2xl border border-[#c5cdd9]/15 bg-[#12161f] p-6"
              >
                <h2 className="text-base font-semibold">
                  Live Website Content &amp; Gallery Controls
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs text-[#8a95a8]">
                      Hero Main Headline
                    </label>
                    <input
                      value={cmsDraft.heroHeadline}
                      onChange={(e) =>
                        setCmsDraft({ ...cmsDraft, heroHeadline: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#c5cdd9]/20 bg-[#05070b] px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-[#8a95a8]">
                      Authorized Surgeon Portrait URL
                    </label>
                    <input
                      value={cmsDraft.surgeonPortraitUrl}
                      onChange={(e) =>
                        setCmsDraft({
                          ...cmsDraft,
                          surgeonPortraitUrl: e.target.value,
                        })
                      }
                      placeholder="Leave blank until clinic supplies official photo"
                      className="w-full rounded-xl border border-[#c5cdd9]/20 bg-[#05070b] px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#8a95a8]">
                    Hero Supporting Headline
                  </label>
                  <input
                    value={cmsDraft.heroSubheadline}
                    onChange={(e) =>
                      setCmsDraft({ ...cmsDraft, heroSubheadline: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#c5cdd9]/20 bg-[#05070b] px-3 py-2 text-xs text-white"
                  />
                </div>
                <div className="flex flex-wrap gap-6 pt-2 text-xs">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={cmsDraft.beforeAfterGalleryEnabled}
                      onChange={(e) =>
                        setCmsDraft({
                          ...cmsDraft,
                          beforeAfterGalleryEnabled: e.target.checked,
                        })
                      }
                      className="accent-[#9ad1e6]"
                    />
                    Enable Before &amp; After Clinic Gallery (Requires Signed Patient Releases)
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={cmsDraft.verifiedGoogleReviewsEnabled}
                      onChange={(e) =>
                        setCmsDraft({
                          ...cmsDraft,
                          verifiedGoogleReviewsEnabled: e.target.checked,
                        })
                      }
                      className="accent-[#9ad1e6]"
                    />
                    Authorized Google Business Reviews API Active
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={savingCms}
                  className="rounded-xl bg-[#9ad1e6] px-5 py-2.5 text-xs font-semibold text-[#05070b] hover:bg-white"
                >
                  {savingCms ? "Saving..." : "Save CMS Configuration"}
                </button>
              </form>

              <div className="rounded-2xl border border-[#c5cdd9]/15 bg-[#12161f] p-6">
                <h3 className="text-sm font-semibold">
                  Research Verification Audit ({data.verifications.length} Items)
                </h3>
                <div className="mt-3 space-y-2 text-xs">
                  {data.verifications.map((v) => (
                    <div
                      key={v.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#c5cdd9]/10 bg-[#05070b] px-4 py-2.5"
                    >
                      <div>
                        <strong className="text-white">{v.information}:</strong>{" "}
                        <span className="text-[#c5cdd9]">{v.valueDisplayed}</span>
                      </div>
                      <span className="font-mono-tech text-[10px] uppercase text-[#9ad1e6]">
                        {v.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* AI INTELLIGENCE */}
          {tab === "ai" && (
            <div className="space-y-4 rounded-2xl border border-[#c5cdd9]/15 bg-[#12161f] p-6">
              <h2 className="text-base font-semibold">
                AI Lead Triage &amp; Suggested Coordinator Replies
              </h2>
              {data.consultations.length === 0 && data.inquiries.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#8a95a8]">
                  Submit a consultation or contact inquiry to generate automated
                  triage summaries and suggested coordinator replies.
                </p>
              ) : (
                <div className="space-y-4">
                  {data.consultations.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-xl border border-[#9ad1e6]/20 bg-[#05070b] p-4 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-[#9ad1e6]">
                          CONSULTATION TRIAGE • {c.ai_priority.toUpperCase()}
                        </span>
                        <span className="text-[#8a95a8]">{c.reference_code}</span>
                      </div>
                      <p className="mt-2 text-[#f4f6f9]">{c.ai_summary}</p>
                    </div>
                  ))}
                  {data.inquiries.map((i) => (
                    <div
                      key={i.id}
                      className="rounded-xl border border-[#c5cdd9]/15 bg-[#05070b] p-4 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-[#9ad1e6]">
                          CATEGORY: {i.ai_category.toUpperCase()}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyReply(i.id, i.ai_suggested_reply)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#c5cdd9]/20 px-2.5 py-1 text-[11px] text-[#c5cdd9] hover:text-white"
                        >
                          {copiedId === i.id ? (
                            <>
                              <Check className="h-3 w-3 text-[#9ad1e6]" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" /> Copy Suggested Reply
                            </>
                          )}
                        </button>
                      </div>
                      <p className="mt-2 text-[#c5cdd9]">{i.ai_suggested_reply}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ANALYTICS */}
          {tab === "analytics" && (
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#c5cdd9]/15 bg-[#12161f] p-6">
                <h2 className="text-sm font-semibold">Page Engagement</h2>
                <div className="mt-4 space-y-2.5 text-xs">
                  {Object.entries(data.analytics.pageViews).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between">
                      <span className="font-mono-tech text-[#c5cdd9]">{k}</span>
                      <span className="font-semibold text-[#9ad1e6]">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-[#c5cdd9]/15 bg-[#12161f] p-6">
                <h2 className="text-sm font-semibold">CTA Conversion Signals</h2>
                <div className="mt-4 space-y-2.5 text-xs">
                  {Object.entries(data.analytics.ctaClicks).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between">
                      <span className="font-mono-tech text-[#c5cdd9]">{k}</span>
                      <span className="font-semibold text-[#9ad1e6]">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECURITY */}
          {tab === "security" && (
            <div className="rounded-2xl border border-[#c5cdd9]/15 bg-[#12161f] p-6">
              <h2 className="text-base font-semibold">
                Security Audit Log ({data.auditLogs.length})
              </h2>
              <div className="mt-4 space-y-2 text-xs">
                {data.auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#c5cdd9]/10 bg-[#05070b] px-4 py-2.5"
                  >
                    <div>
                      <span className="font-mono-tech text-[#9ad1e6]">
                        {log.action}
                      </span>{" "}
                      — <span className="text-white">{log.actor}</span> (
                      {log.target})
                    </div>
                    <span className="font-mono-tech text-[10px] text-[#8a95a8]">
                      {new Date(log.created_at).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
