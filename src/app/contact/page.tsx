import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/interactive/ContactForm";
import { CLINIC_INFO } from "@/data/verification";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Design Plastic Surgery at 5733 NW 7th St, Miami, FL 33126. Call (305) 593-0056 or send an inquiry online.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Miami Clinic Desk"
        title="Contact & Directions."
        subtitle="Reach our Miami team directly by telephone, email, or the secure inquiry form below."
        badge="5733 NW 7th St, Miami"
      />

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:px-10">
          <div className="space-y-6 lg:col-span-5">
            <div className="glass-obsidian space-y-5 rounded-3xl p-7">
              <h2 className="font-display text-3xl text-[#f4f6f9]">
                Verified Clinic Details
              </h2>

              <div className="space-y-4 text-sm text-[#c5cdd9]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#9ad1e6]" />
                  <div>
                    <p className="font-medium text-[#f4f6f9]">Address</p>
                    <p>{CLINIC_INFO.address.formatted}</p>
                    <a
                      href={CLINIC_INFO.address.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs text-[#9ad1e6] hover:text-white"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-[#9ad1e6]" />
                  <div>
                    <p className="font-medium text-[#f4f6f9]">Telephone</p>
                    {CLINIC_INFO.phones.map((p) => (
                      <a
                        key={p.number}
                        href={p.href}
                        className="block hover:text-[#9ad1e6]"
                      >
                        {p.label}: {p.number}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-[#9ad1e6]" />
                  <div>
                    <p className="font-medium text-[#f4f6f9]">Email</p>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="hover:text-[#9ad1e6]"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-[#d4c0a1]" />
                  <div>
                    <p className="font-medium text-[#f4f6f9]">Clinic Hours</p>
                    <p className="text-xs text-[#8a95a8]">
                      {CLINIC_INFO.hoursStatus}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
