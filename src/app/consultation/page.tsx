import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SmartBookingFlow } from "@/components/interactive/SmartBookingFlow";
import { getProcedureBySlug } from "@/data/procedures";

export const metadata: Metadata = {
  title: "Consultation Booking",
  description:
    "Request a surgical consultation at Design Plastic Surgery in Miami, FL through our six-step smart booking experience.",
};

export default async function ConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ procedure?: string }>;
}) {
  const sp = await searchParams;
  const matched = sp.procedure ? getProcedureBySlug(sp.procedure) : undefined;

  return (
    <>
      <PageHero
        kicker="Six-Step Consultation Request"
        title="Schedule Your Consultation."
        subtitle="Select your consultation format, preferred date, and contact preferences. Our Miami coordination desk confirms final appointment availability directly."
        badge="5733 NW 7th St, Miami"
      />

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <SmartBookingFlow defaultProcedure={matched?.title} />
        </div>
      </section>
    </>
  );
}
