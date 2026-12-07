"use client";

import React, { useRef } from "react";
import Link from "next/link";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  ctaKey?: string;
  type?: "button" | "submit";
}

export function MagneticButton({
  href,
  onClick,
  children,
  variant = "primary",
  className = "",
  ctaKey,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) {
      ref.current.style.transform = "translate3d(0, 0, 0)";
    }
  };

  const trackClick = () => {
    if (ctaKey) {
      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "cta_click", key: ctaKey }),
      }).catch(() => {});
    }
    onClick?.();
  };

  const base =
    "inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-all duration-300";
  const styles = {
    primary:
      "bg-[#f4f6f9] text-[#05070b] shadow-[0_0_32px_rgba(154,209,230,0.22)] hover:bg-[#9ad1e6] hover:shadow-[0_0_40px_rgba(154,209,230,0.4)]",
    secondary:
      "border border-[#c5cdd9]/30 bg-[#0a1120]/70 text-[#f4f6f9] backdrop-blur-md hover:border-[#9ad1e6]/70 hover:bg-[#0f192e]",
    ghost:
      "border border-[#d4c0a1]/30 text-[#d4c0a1] hover:border-[#d4c0a1] hover:bg-[#d4c0a1]/10",
  }[variant];

  return (
    <div
      ref={ref}
      data-magnetic
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-block transition-transform duration-300 ease-out will-change-transform"
    >
      {href ? (
        <Link href={href} onClick={trackClick} className={`${base} ${styles} ${className}`}>
          {children}
        </Link>
      ) : (
        <button type={type} onClick={trackClick} className={`${base} ${styles} ${className}`}>
          {children}
        </button>
      )}
    </div>
  );
}
