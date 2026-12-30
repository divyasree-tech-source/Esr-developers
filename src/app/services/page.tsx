import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bank, Buildings, House, Key, PaintRoller, Scales, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { brand } from "@/lib/data";
import { PageHero } from "@/components/Motion";
import { Reveal } from "@/components/Reveal";
import { House3D } from "@/components/three/House3D";
import { Faq, ProcessSteps } from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services",
  description: "Buying, selling, renting, property management, interiors and home loans from ESR Developers.",
};

const services = [
  { Icon: House, title: "Buy a home", text: "Shortlists matched to your budget, private viewings and an agent who negotiates for you." },
  { Icon: Key, title: "Rent a property", text: "Verified rentals with clear lease terms. Move in within days, not weeks." },
  { Icon: Buildings, title: "Sell your property", text: "Professional photos, 3D tours and pricing based on recent sales near you." },
  { Icon: Scales, title: "Legal support", text: "Contracts, title checks and closing handled by our in house legal team." },
  { Icon: Bank, title: "Home loans", text: "Compare offers from partner lenders and get pre approved in 48 hours." },
  { Icon: PaintRoller, title: "Interior design", text: "Furnishing and staging packages that make a new house feel like home." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything you need to buy, sell or rent"
        text="One team for the whole journey, from the first search to the day you move in."
        image="photo-1600607687939-ce8a6c25118c"
      />

      <section className="mx-auto max-w-[1600px] px-6 lg:px-10 py-24">
        <Reveal>
          <h2 className="max-w-xl text-3xl font-bold text-ink sm:text-4xl">Services built around your move</h2>
          <p className="mt-4 max-w-xl text-base text-muted">Pick one service or let us handle the whole process.</p>
        </Reveal>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={(i % 3) * 0.08} className="group relative h-full overflow-hidden rounded-2xl border border-line bg-white p-8 transition-all duration-500 ease-out-expo hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(16,24,40,0.10)]">
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-all duration-500 ease-out-expo group-hover:rotate-6 group-hover:bg-brand group-hover:text-white">
                  <Icon size={28} />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm text-muted">{text}</p>
                <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                  Get started <ArrowRight size={16} weight="bold" className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section id="process" className="scroll-mt-24 bg-cream py-24">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
          <Reveal>
            <h2 className="text-center text-3xl font-bold text-ink sm:text-4xl">How it works</h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-base text-muted">Four steps from your first search to your new front door.</p>
          </Reveal>
          <ProcessSteps />
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] grid-cols-[minmax(0,1fr)] items-center gap-12 px-6 lg:px-10 py-24 lg:grid-cols-2">
        <Reveal>
          <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">3D tours</span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">See every angle before you book a viewing</h2>
          <p className="mt-4 text-base text-muted">
            Our listings include an interactive model like this one. Drag it to look around, check where the sun falls and how the rooms connect.
          </p>
          <Link href="/properties" className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-brand-dark active:scale-[0.98]">
            Browse properties <ArrowRight size={16} weight="bold" className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
          </Link>
        </Reveal>
        <div className="h-[380px] rounded-2xl bg-cream sm:h-[460px]">
          <House3D />
        </div>
      </section>

      <section id="faq" className="mx-auto grid max-w-[1600px] grid-cols-[minmax(0,1fr)] scroll-mt-24 gap-10 px-6 pb-8 lg:grid-cols-[0.85fr_1.4fr] lg:gap-16 lg:px-10">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              <span className="h-px w-8 bg-muted/60" /> FAQ
            </p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-ink sm:text-5xl">
              Frequently asked <span className="text-brand">questions.</span>
            </h2>
            <p className="mt-4 max-w-md text-base text-muted">
              Straight answers about buying, renting and selling with ESR Developers across Hyderabad, Vijayawada and Guntur.
            </p>
            <div className="relative mt-8 overflow-hidden rounded-3xl bg-forest p-6 text-white sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/40 blur-3xl" />
              <p className="relative text-xl font-semibold">Still have a question?</p>
              <p className="relative mt-2 text-sm text-white/70">Message us on WhatsApp and an agent will reply within the hour.</p>
              <div className="relative mt-6 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent("Hi ESR Developers, I have a question.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-forest transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.98]"
                >
                  <WhatsappLogo size={18} weight="fill" /> Chat on WhatsApp
                </a>
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold transition-colors duration-300 hover:bg-white hover:text-forest">
                  Contact us <ArrowRight size={16} weight="bold" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
        <Faq />
      </section>
    </>
  );
}
