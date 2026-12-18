import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "./lib/pageMetadata";
import Header from "./components/Header";
import Services from "./components/Services";
import Projecten from "./components/Projecten";
import FloatingButtons from "./components/FloatingButtons";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BeforeAfterSlider from "./components/BeforeAfterSlider";
import Stats from "./components/Stats";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import ServiceArea from "./components/ServiceArea";
import GoogleReviews from "./components/GoogleReviews";
import CallToAction from "./components/CallToAction";

export const metadata = pageMetadata({
  title: "Klusbedrijf Elst & Gelderland | M.S. Kracht Klusbedrijf",
  description: "Klusbedrijf uit Elst voor renovatie, schilderwerk, stucwerk, badkamers en vloeren in Gelderland. Bekijk ons werk en vraag vrijblijvend een offerte aan.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <Header />

      <main>
        {/* HERO */}
        <section className="relative min-h-[85svh] md:min-h-screen">
          {/* Achtergrond afbeelding */}
          <Image
            src="/hero.jpg"
            alt="M.S. Kracht Klusbedrijf in Elst"
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />

          {/* Blauwe overlay */}
          <div className="absolute inset-0 bg-blue-950/70" />

          {/* Hero content */}
          <div className="relative z-10 flex min-h-[85svh] flex-col md:min-h-screen items-center justify-center px-6 py-24 text-center text-white">
            <div className="max-w-5xl">
              <p className="mb-5 font-semibold uppercase tracking-[3px] text-blue-200">
                M.S. Kracht Klusbedrijf · Elst
              </p>

              <h1 className="text-4xl font-black leading-tight sm:text-5xl md:text-7xl">
                Klusbedrijf uit Elst voor renovatie en verbouwing in Gelderland
              </h1>

              <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-blue-50 md:text-2xl md:leading-10">
                Van badkamerrenovatie en schilderwerk tot vloeren en zolderrenovatie.
                Vanuit Elst werken we in heel Gelderland. Beschrijf uw klus en vraag vrijblijvend een offerte aan.
              </p>

              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="rounded-xl bg-blue-600 px-8 py-4 text-lg font-bold transition hover:scale-105 hover:bg-blue-700"
                >
                  Vraag gratis een offerte aan
                </a>

                <a
                  href="tel:+31643680281"
                  className="rounded-xl border-2 border-white px-8 py-4 text-lg font-bold transition hover:bg-white hover:text-blue-950"
                >
                  Bel direct
                </a>
              </div>

              <p className="mt-4 text-sm text-blue-100">Vrijblijvend · Persoonlijk contact · Duidelijke afspraken</p>

              {/* Trust */}
              <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center justify-center gap-3 rounded-2xl border border-white/20 bg-black/20 px-6 py-5 backdrop-blur-sm sm:flex-row sm:gap-6">
                <div
                  className="flex items-center gap-1 text-yellow-400"
                  aria-label="5 van 5 sterren"
                >
                  <span className="text-xl">★</span>
                  <span className="text-xl">★</span>
                  <span className="text-xl">★</span>
                  <span className="text-xl">★</span>
                  <span className="text-xl">★</span>
                </div>

                <span className="font-bold text-white">
                  5.0 / 5 — 17 Google Reviews
                </span>

                <span className="hidden text-white/40 sm:block">|</span>

                <span className="text-sm text-blue-100">
                  <Link href="/elst" className="font-semibold underline underline-offset-4">Klusbedrijf in Elst</Link>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <Stats />

        {/* SERVICES */}
        <Services />

        {/* OFFERTE CTA */}
        <section className="bg-blue-50 px-6 py-14">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
                Heeft u een vergelijkbare klus?
              </h2>

              <p className="mt-2 text-slate-600">
                Bespreek uw renovatie, verbouwing of andere werkzaamheden
                vrijblijvend met M.S. Kracht Klusbedrijf.
              </p>
            </div>

            <a
              href="#contact"
              className="shrink-0 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Vraag vrijblijvend een offerte aan
            </a>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <WhyChooseUs />

        {/* ABOUT */}
        <About />

        {/* PROJECTS */}
        <Projecten />

        {/* BEFORE / AFTER */}
        <BeforeAfterSlider />

        {/* GOOGLE REVIEWS */}
        <GoogleReviews />

        {/* SERVICE AREA */}
        <ServiceArea />

        {/* FINAL CTA */}
        <CallToAction />

        {/* CONTACT */}
        <Contact />

        <FloatingButtons />

        <Footer />
      </main>
    </>
  );
}
