"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck } from "lucide-react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { DesignAIConcierge } from "@/components/interactive/DesignAIConcierge";

export function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <CustomCursor />
      <SiteHeader />
      <main id="main-content" className="min-h-screen">
        {children}
      </main>
      <SiteFooter />
      <DesignAIConcierge />
      <CookieConsent />

      {/* Mobile Sticky Consultation Bar (Section 15) */}
      <div className="fixed bottom-4 left-4 z-40 sm:hidden">
        <Link
          href="/consultation"
          className="inline-flex items-center gap-2 rounded-full bg-[#9ad1e6] px-4 py-2.5 text-xs font-semibold text-[#05070b] shadow-xl"
        >
          <CalendarCheck className="h-4 w-4" />
          Request Consultation
        </Link>
      </div>
    </>
  );
}
