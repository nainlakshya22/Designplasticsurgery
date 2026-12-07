import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { CLINIC_INFO, DOCTOR_PROFILE } from "@/data/verification";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#c5cdd9]/15 bg-[#04060a] pt-16 pb-24 sm:pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d4c0a1]/30 bg-[#0a1120] p-1.5">
                <img
                  src="/images/brand/dps-monogram.png"
                  alt="Design Plastic Surgery Official Monogram"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-2xl tracking-[0.12em] text-[#f4f6f9]">
                  DESIGN
                </p>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#9ad1e6]">
                  Plastic Surgery • Miami, FL
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#8a95a8]">
              {CLINIC_INFO.tagline} Medical content is provided for educational
              purposes only. Individual surgical outcomes vary.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4c0a1]/25 bg-[#0a1120] px-3 py-1.5 text-[11px] text-[#d4c0a1]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>FL DOH #{DOCTOR_PROFILE.licenseNumber} Active</span>
            </div>
          </div>

          {/* Procedures */}
          <div>
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#f4f6f9]">
              Procedures
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#8a95a8]">
              <li><Link href="/procedures/brazilian-butt-lift" className="hover:text-[#9ad1e6]">Brazilian Butt Lift</Link></li>
              <li><Link href="/procedures/tummy-tuck" className="hover:text-[#9ad1e6]">Tummy Tuck</Link></li>
              <li><Link href="/procedures/mommy-makeover" className="hover:text-[#9ad1e6]">Mommy Makeover</Link></li>
              <li><Link href="/procedures/breast-augmentation" className="hover:text-[#9ad1e6]">Breast Augmentation</Link></li>
              <li><Link href="/procedures/liposuction" className="hover:text-[#9ad1e6]">Liposuction</Link></li>
              <li><Link href="/procedures/facelift" className="hover:text-[#9ad1e6]">Facelift</Link></li>
              <li><Link href="/procedures/rhinoplasty" className="hover:text-[#9ad1e6]">Rhinoplasty</Link></li>
              <li><Link href="/procedures/body-sculpting" className="hover:text-[#9ad1e6]">Body Sculpting</Link></li>
            </ul>
          </div>

          {/* Clinic & Trust */}
          <div>
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#f4f6f9]">
              Clinic &amp; Governance
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#8a95a8]">
              <li><Link href="/about" className="hover:text-[#9ad1e6]">About the Clinic</Link></li>
              <li><Link href="/doctor" className="hover:text-[#9ad1e6]">Meet Dr. Fernando J. Lora</Link></li>
              <li><Link href="/patient-journey" className="hover:text-[#9ad1e6]">Patient Journey</Link></li>
              <li><Link href="/before-and-after" className="hover:text-[#9ad1e6]">Before &amp; After Vault</Link></li>
              <li><Link href="/gallery" className="hover:text-[#9ad1e6]">Visual &amp; 3D Gallery</Link></li>
              <li><Link href="/faqs" className="hover:text-[#9ad1e6]">Patient FAQs</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#9ad1e6]">Privacy Policy</Link></li>
              <li><Link href="/terms-of-use" className="hover:text-[#9ad1e6]">Terms of Use &amp; Disclaimers</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#f4f6f9]">
              Miami Location
            </h3>
            <div className="mt-4 space-y-3 text-xs text-[#c5cdd9]">
              <a
                href={CLINIC_INFO.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-[#9ad1e6]"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9ad1e6]" />
                <span>{CLINIC_INFO.address.formatted}</span>
              </a>
              {CLINIC_INFO.phones.map((p) => (
                <a
                  key={p.number}
                  href={p.href}
                  className="flex items-center gap-2.5 hover:text-[#9ad1e6]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#9ad1e6]" />
                  <span>{p.number}</span>
                </a>
              ))}
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-[#9ad1e6]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#9ad1e6]" />
                <span>{CLINIC_INFO.email}</span>
              </a>
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-[#8a95a8]">
              {CLINIC_INFO.hoursStatus}
            </p>
          </div>
        </div>

        <div className="hairline-divider my-10" />

        <div className="flex flex-col justify-between gap-4 text-[11px] text-[#8a95a8] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Design Plastic Surgery (Miami, FL).
            Informational content is not medical advice; outcomes vary individually.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-[#8a95a8] hover:text-[#9ad1e6]">
              Staff Portal
            </Link>
            <span className="font-mono-tech text-[#d4c0a1]">
              Digital Experience by LAKSHYA®
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
