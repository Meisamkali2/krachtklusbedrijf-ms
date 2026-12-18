import { pageMetadata } from "../lib/pageMetadata";
import ServiceSchema from "../components/seo/ServiceSchema";
import BreadcrumbSchema from "../components/seo/BreadcrumbSchema";
import Link from "next/link";
import Image from "next/image";

export const metadata = pageMetadata({
  title: "Stucwerk in Elst, Arnhem en Nijmegen",
  description: "Stucadoor gezocht? M.S. Kracht Klusbedrijf helpt met stucwerk en wand- en plafondafwerking in Elst en omgeving. Vraag vrijblijvend een offerte aan.",
  path: "/stucwerk",
});

export default function StucwerkPage() {
  return (
    <main className="bg-white text-slate-900">
      <ServiceSchema name="Stucwerk" description="Wand- en plafondafwerking in Elst en omgeving." url="https://www.krachtklusbedrijf-ms.nl/stucwerk" />
      <BreadcrumbSchema items={[{ name: "Home", url: "https://www.krachtklusbedrijf-ms.nl/" }, { name: "Stucwerk", url: "https://www.krachtklusbedrijf-ms.nl/stucwerk" }]} />
      <section className="bg-slate-950 px-6 py-24 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="font-bold text-blue-400">M.S. Kracht Klusbedrijf · Elst</p>
          <h1 className="mt-4 text-4xl font-black md:text-6xl">Stucwerk voor muren en plafonds in Elst en omgeving</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">Zoekt u een stucadoor voor het glad afwerken van muren of plafonds? Wij bespreken de ondergrond, uw wensen en de gewenste afwerking, ook in combinatie met schilderwerk.</p>
          <Link href="/#contact" className="mt-8 inline-block rounded-xl bg-blue-600 px-8 py-4 font-bold text-white">Vraag vrijblijvend een offerte aan</Link>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-3xl font-bold">Wand- en plafondafwerking</h2>
        <p className="mt-5 leading-8">Van oneffen muren tot het voorbereiden van oppervlakken voor nieuw schilderwerk: we bekijken welke werkzaamheden nodig zijn. Vermeld bij uw aanvraag het aantal vierkante meters, de huidige staat van de ondergrond en uw gewenste afwerking.</p>
        <div className="mt-10 grid items-center gap-8 md:grid-cols-2">
          <Image src="/projecten/stucwerk-schilderwerk/ms1.jpeg" alt="Uitgevoerd stucwerk en binnenschilderwerk door M.S. Kracht Klusbedrijf" width={800} height={600} className="h-auto w-full rounded-2xl object-cover" />
          <div>
            <h2 className="text-2xl font-bold">Bekijk uitgevoerd stucwerk</h2>
            <p className="mt-4 leading-7">Bekijk ons project met wand- en plafondafwerking en binnenschilderwerk.</p>
            <Link href="/projecten/stucwerk-schilderwerk" className="mt-4 inline-block font-bold text-blue-700 underline">Bekijk projectfoto’s</Link>
            <p className="mt-5">Ook schilderwerk nodig? Bekijk onze <Link href="/schilderwerk" className="text-blue-700 underline">schilderwerkzaamheden</Link>.</p>
          </div>
        </div>
        <h2 className="mt-16 text-3xl font-bold">Stucwerk in uw regio</h2>
        <div className="mt-5 flex flex-wrap gap-4">
          {["Elst", "Arnhem", "Nijmegen", "Bemmel", "Huissen", "Lent", "Oosterbeek"].map(city => <Link key={city} href={`/${city.toLowerCase()}`} className="rounded-lg bg-slate-100 px-4 py-2 text-blue-800">{city}</Link>)}
        </div>
        <h2 className="mt-16 text-3xl font-bold">Wat kost stucwerk?</h2>
        <p className="mt-4 leading-8">De prijs hangt af van de oppervlakte, ondergrond en gewenste afwerking. Stuur een korte omschrijving en eventueel foto's mee, zodat we uw aanvraag kunnen bespreken.</p>
        <Link href="/#contact" className="mt-6 inline-block rounded-xl bg-blue-700 px-8 py-4 font-bold text-white">Vraag uw vrijblijvende offerte aan</Link>
      </section>
    </main>
  );
}
