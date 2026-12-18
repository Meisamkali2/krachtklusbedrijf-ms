import { pageMetadata } from "../lib/pageMetadata";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Phone,
} from "lucide-react";
import ServiceLayout from "../components/services/ServiceLayout";

export const metadata = pageMetadata({
  title: "Complete woningrenovatie in Elst en omgeving",
  description:
    "Complete woningrenovatie in Elst, Arnhem of Nijmegen? Bespreek uw verbouwing, vloeren, stucwerk en afwerking. Vraag vrijblijvend een offerte aan.",
  path: "/renovatie",
});

const renovationServices = [
  { title: "Stucwerk", text: "Muren en plafonds glad afwerken als onderdeel van uw renovatie.", href: "/stucwerk" },
  {
    title: "Badkamerrenovatie",
    text: "Uw badkamer vernieuwen en de ruimte praktisch en verzorgd afwerken.",
    href: "/badkamer-renovatie",
  },
  {
    title: "Schilderwerk",
    text: "Binnen- en buitenschilderwerk voor een frisse en nette afwerking.",
    href: "/schilderwerk",
  },
  {
    title: "Vloeren",
    text: "Vloeren leggen en vernieuwen als onderdeel van een renovatie of verbouwing.",
    href: "/vloeren",
  },
  {
    title: "Isolatie",
    text: "Isolatiewerkzaamheden voor meer comfort en een energiezuiniger woning.",
    href: "/isolatie",
  },
  {
    title: "Zolderrenovatie",
    text: "Een zolder vernieuwen en de beschikbare ruimte beter benutten.",
    href: "/zolder-renovatie",
  },
];

const serviceAreas = [
  { name: "Elst", href: "/elst" },
  { name: "Arnhem", href: "/arnhem" },
  { name: "Nijmegen", href: "/nijmegen" },
  { name: "Huissen", href: "/huissen" },
  { name: "Bemmel", href: "/bemmel" },
  { name: "Lent", href: "/lent" },
  { name: "Oosterbeek", href: "/oosterbeek" },
];

const steps = [
  {
    number: "01",
    title: "Kennismaken",
    text: "We bespreken uw wensen en bekijken welke werkzaamheden nodig zijn voor uw woning.",
  },
  {
    number: "02",
    title: "Werkzaamheden afstemmen",
    text: "We bespreken de werkzaamheden en maken duidelijke afspraken over de uitvoering.",
  },
  {
    number: "03",
    title: "Uitvoering",
    text: "De afgesproken werkzaamheden worden zorgvuldig uitgevoerd met aandacht voor een nette afwerking.",
  },
];

export const revalidate = 3600;

export default function RenovatiePage() {
  return (
    <ServiceLayout
      badge="RENOVATIE"
      title="Complete woningrenovatie in Elst en omgeving"
      description="M.S. Kracht Klusbedrijf helpt huiseigenaren, verhuurders en vastgoedbeheerders met complete renovaties en kleinere verbouwingen in Elst, Arnhem, Nijmegen en omgeving."
      serviceName="Renovatie"
      serviceUrl="https://www.krachtklusbedrijf-ms.nl/renovatie"
      quoteDetails="Vermeld de locatie, het type pand, het aantal ruimtes, de gewenste werkzaamheden en uw planning. Stuur eventueel foto’s mee."
    >
      {/* Intro */}
      <section className="bg-white py-14 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-7 px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-16 lg:gap-y-8">
          <div className="lg:col-start-2 lg:row-start-1 lg:self-end">
            <p className="font-semibold uppercase tracking-[4px] text-blue-600">
              Renovatie in Gelderland
            </p>

            <h2 className="mt-4 text-4xl font-black text-slate-900 md:text-5xl">
              Een complete woning of meerdere ruimtes renoveren
            </h2>
          </div>

          <Image
            src="/renovatie-werk.webp"
            alt="Medewerker van M.S. Kracht Klusbedrijf aan het werk aan een plafond"
            width={723}
            height={960}
            sizes="(min-width: 1024px) 384px, (min-width: 352px) 304px, calc(100vw - 48px)"
            className="mx-auto aspect-[4/5] w-full max-w-[304px] rounded-2xl object-cover object-[center_35%] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:h-auto lg:max-w-sm lg:self-center lg:rounded-3xl"
          />

          <div className="lg:col-start-2 lg:row-start-2">
            <div className="space-y-6 text-lg leading-8 text-slate-600">
              <p>
                Een renovatie kan bestaan uit het vernieuwen van één ruimte
                of uit meerdere werkzaamheden binnen dezelfde verbouwing.
                M.S. Kracht Klusbedrijf helpt huiseigenaren, verhuurders en vastgoedbeheerders bij renovaties van woningen en meerdere ruimtes.
              </p>

              <p>
                Van stucwerk, schilderwerk en vloeren tot badkamers, keukens, isolatie en
                zolderrenovatie: we bespreken wat uw woning nodig heeft en
                welke werkzaamheden bij uw project passen.
              </p>

              <p>
                Een goede voorbereiding is belangrijk. Daarom bespreken we
                vooraf uw wensen en maken we duidelijke afspraken over de
                werkzaamheden en de verdere uitvoering.
              </p>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
              >
                Vraag vrijblijvend een offerte aan
                <ArrowRight size={20} />
              </Link>

              <a
                href="tel:+31643680281"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-slate-200 px-8 py-4 font-bold text-slate-800 transition duration-300 hover:border-blue-600 hover:text-blue-700"
              >
                <Phone size={19} />
                Bel direct
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Renovation services */}
      <section className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="font-semibold uppercase tracking-[4px] text-blue-600">
              ONZE RENOVATIEWERKZAAMHEDEN
            </p>

            <h2 className="mt-4 text-4xl font-black text-slate-900 md:text-5xl">
              Verschillende werkzaamheden binnen één renovatie
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Iedere woning en ieder renovatieproject is anders. Bekijk
              hieronder enkele werkzaamheden die onderdeel kunnen zijn van
              uw renovatie.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {renovationServices.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100">
                  <CheckCircle
                    size={23}
                    className="text-blue-700"
                  />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {service.text}
                </p>

                <span className="mt-6 inline-flex items-center gap-2 font-bold text-blue-700">
                  Bekijk dienst
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}

            <Link
              href="/projecten"
              className="group rounded-3xl bg-blue-900 p-8 text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-xl"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <ArrowRight size={23} />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Bekijk onze projecten
              </h3>

              <p className="mt-4 leading-7 text-blue-100">
                Bekijk voorbeelden van renovatie- en
                verbouwingsprojecten die door M.S. Kracht Klusbedrijf
                zijn uitgevoerd.
              </p>

              <span className="mt-6 inline-flex items-center gap-2 font-bold">
                Bekijk projecten
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <p className="font-semibold uppercase tracking-[4px] text-blue-600">
              ONS WERKGEBIED
            </p>

            <h2 className="mt-4 text-4xl font-black text-slate-900 md:text-5xl">
              Renovatie in heel Gelderland
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              M.S. Kracht Klusbedrijf is gevestigd in Elst en voert
              renovatie- en verbouwingswerkzaamheden uit in heel Gelderland.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {serviceAreas.map((area) => (
              <Link
                key={area.name}
                href={area.href}
                className="rounded-xl bg-slate-100 px-6 py-3 font-semibold text-slate-800 transition hover:bg-blue-100 hover:text-blue-800"
              >
                Klusbedrijf {area.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <p className="font-semibold uppercase tracking-[4px] text-blue-600">
              ONZE WERKWIJZE
            </p>

            <h2 className="mt-4 text-4xl font-black text-slate-900 md:text-5xl">
              Zo pakken we een renovatie aan
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              Van de eerste aanvraag tot de uitvoering: duidelijke
              communicatie helpt om uw renovatie goed voor te bereiden.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl bg-white p-8 shadow-lg"
              >
                <div className="text-3xl font-black text-blue-700">
                  {step.number}
                </div>

                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="font-semibold uppercase tracking-[4px] text-blue-600">
            RENOVATIE IN GELDERLAND
          </p>

          <h2 className="mt-4 text-4xl font-black text-slate-900 md:text-5xl">
            Wilt u uw renovatie bespreken?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Vertel ons wat u wilt laten renoveren of verbouwen. We bespreken
            graag uw wensen en de mogelijkheden voor uw woning.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-lg font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
            >
              Vraag vrijblijvend een offerte aan
              <ArrowRight size={21} />
            </Link>

            <a
              href="tel:+31643680281"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-slate-300 px-8 py-4 text-lg font-bold text-slate-800 transition duration-300 hover:border-blue-600 hover:text-blue-700"
            >
              <Phone size={20} />
              Bel direct
            </a>
          </div>
        </div>
      </section>
      <section className="bg-white px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-slate-900">Bekijk ons werk</h2>
          <Link
            href="/projecten/uitbouw"
            className="mt-4 inline-block font-semibold text-blue-700 underline underline-offset-4"
          >
            Bekijk een uitgevoerde uitbouw in Elst
          </Link>
        </div>
      </section>
    </ServiceLayout>
  );
}