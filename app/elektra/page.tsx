import type { Metadata } from "next";
import Link from "next/link";
import ServiceLayout from "../components/services/ServiceLayout";

export const metadata: Metadata = {
  title: "Elektra bij renovatie in Gelderland",
  description:
    "Elektrische werkzaamheden bij een renovatie of verbouwing in Gelderland. Bespreek de bestaande situatie en de gewenste aanpassingen.",
  alternates: { canonical: "/elektra" },
};

export default function ElektraPage() {
  return (
    <ServiceLayout badge="ELEKTRA" title="Elektra bij renovatie in Gelderland"
      description="M.S. Kracht Klusbedrijf helpt met elektrische werkzaamheden, installaties en uitbreidingen bij renovatie en verbouwing."
      serviceName="Elektra"
      serviceUrl="https://www.krachtklusbedrijf-ms.nl/elektra"
      quoteDetails="Vermeld om welke ruimte het gaat en welke aansluitingen of lichtpunten u wilt laten aanpassen. Beschrijf, voor zover bekend, de huidige situatie."
    >
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-3xl font-bold text-slate-900">Elektrische werkzaamheden afstemmen op uw verbouwing</h2>
          <p className="mt-6 text-lg leading-8 text-slate-700">Bij een renovatie kan ook de elektrische installatie aandacht nodig hebben. Vertel ons welke werkzaamheden u wilt laten uitvoeren, waar het project zich bevindt en wat de bestaande situatie is. We bespreken vooraf welke werkzaamheden mogelijk zijn en welke afspraken nodig zijn.</p>
          <h2 className="mt-10 text-2xl font-bold text-slate-900">Vraag een offerte aan voor uw project</h2>
          <p className="mt-4 leading-8 text-slate-700">Heeft u plannen voor elektrische werkzaamheden in Gelderland? Neem contact op om uw wensen te bespreken. U kunt ook onze <Link href="/renovatie" className="font-semibold text-blue-700 underline">renovatiediensten</Link> bekijken.</p>
          <Link href="/#contact" className="mt-8 inline-flex rounded-xl bg-blue-700 px-7 py-4 font-bold text-white">Vraag vrijblijvend een offerte aan</Link>
        </div>
      </section>
    </ServiceLayout>
  );
}
