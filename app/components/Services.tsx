import Link from "next/link";
import {
  Paintbrush,
  Hammer,
  Layers,
  Bath,
  House,
  Zap,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Laminaat en vloeren leggen",
    icon: Layers,
    text: "Laminaat laten leggen of een bestaande vloer vernieuwen in Gelderland. We bespreken de ondergrond en de afwerking vooraf.",
    href: "/vloeren",
    linkLabel: "Bekijk vloerwerkzaamheden",
  },
  {
    title: "Schilderwerk",
    icon: Paintbrush,
    text: "Binnen- en buitenschilderwerk voor een nette, duurzame afwerking van uw woning of bedrijfspand.",
    href: "/schilderwerk",
  },
  {
    title: "Stucwerk",
    icon: Layers,
    text: "Muren en plafonds glad laten afwerken, ook in combinatie met schilderwerk.",
    href: "/stucwerk",
  },
  {
    title: "Complete woningrenovatie",
    icon: Hammer,
    text: "Complete woningrenovatie en verbouwing voor huiseigenaren, verhuurders en vastgoedbeheerders.",
    href: "/renovatie",
  },
  {
    title: "Badkamerrenovatie",
    icon: Bath,
    text: "Uw badkamer vernieuwen, van tegelwerk tot de afwerking van de ruimte.",
    href: "/badkamer-renovatie",
    linkLabel: "Bekijk badkamerrenovatie",
  },
  {
    title: "Zolderrenovatie",
    icon: House,
    text: "Uw zolder vernieuwen, isoleren of afwerken zodat de ruimte past bij uw plannen.",
    href: "/zolder-renovatie",
    linkLabel: "Bekijk zolderrenovatie",
  },
  {
    title: "Elektra",
    icon: Zap,
    text: "Elektrische installaties, uitbreidingen en werkzaamheden voor renovatie en verbouwing.",
    href: "/elektra",
    linkLabel: "Bekijk dienst",
  },
  {
    title: "Isolatie",
    icon: ShieldCheck,
    text: "Isolatiewerkzaamheden voor meer wooncomfort en een energiezuiniger huis.",
    href: "/isolatie",
  },
];

export default function Services() {
  return (
    <section
      id="diensten"
      className="bg-gradient-to-b from-slate-50 to-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Intro */}
        <div className="mb-16 text-center">
          <p className="font-semibold uppercase tracking-[4px] text-blue-600">
            Onze diensten
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
            Renovatie en vakwerk voor uw woning
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Van laminaat leggen en schilderwerk tot renovatie, elektra en isolatie. M.S.
            Kracht Klusbedrijf helpt u met verschillende werkzaamheden in
            heel Gelderland.
          </p>
        </div>

        {/* Services */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.title}
                href={service.href}
                className="group rounded-3xl first:md:col-span-2 border border-slate-200 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl"
              >
                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-100 transition duration-300 group-hover:bg-blue-600">
                  <Icon
                    size={42}
                    className="text-blue-600 transition duration-300 group-hover:text-white"
                  />
                </div>

                <h3 className="mb-4 text-2xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="leading-8 text-slate-600">
                  {service.text}
                </p>

                <div className="mt-6 flex items-center gap-2 font-semibold text-blue-600">
                  {service.linkLabel ?? "Bekijk dienst"}
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-3xl bg-blue-950 px-6 py-10 text-center text-white md:px-10">
          <h3 className="text-3xl font-bold">
            Heeft u een klus of renovatie in gedachten?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-blue-100">
            Vertel ons wat u wilt laten uitvoeren. We bekijken uw project en
            bespreken graag de mogelijkheden.
          </p>

          <Link
            href="#contact"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 text-lg font-bold text-blue-900 transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Vraag vrijblijvend een offerte aan
            <ArrowRight size={21} />
          </Link>
        </div>
      </div>
    </section>
  );
}
