import type { Metadata } from "next";
import Image from "next/image";
import { Buildings, HandHeart, Leaf, Target } from "@phosphor-icons/react/dist/ssr";
import { Counter, PageHero, TaglineReveal } from "@/components/Motion";
import { Reveal } from "@/components/Reveal";
import { TeamArc } from "@/components/TeamArc";
import { img } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "ESR Developers has built and sold homes for 18 years. Meet the team and see how we work.",
};

const values = [
  { Icon: Target, title: "Honest pricing", text: "Every listing shows the full price, fees and history. No surprises at signing." },
  { Icon: Buildings, title: "Built to last", text: "We develop our own projects with tested materials and a ten year structural warranty." },
  { Icon: Leaf, title: "Greener homes", text: "Solar ready roofs, heat pumps and native gardens come standard on new ESR builds." },
  { Icon: HandHeart, title: "People first", text: "One agent stays with you from the first viewing to the day you get your keys." },
];


export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="We build homes and help people find them"
        text="ESR Developers started as a small builder in Hyderabad. Today we design, develop and sell homes across Telangana and Andhra Pradesh."
        image="photo-1600596542815-ffad4c1539a9"
      />

      {/* story */}
      <section className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 lg:px-10 py-24 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-[560px] pb-12 pr-10 sm:pr-14">
          <div className="relative aspect-[5/6] overflow-hidden rounded-3xl shadow-[0_24px_60px_rgba(14,42,33,0.18)]">
            <Image src={img("photo-1600566753190-17f0baa2a6c3", 900)} alt="Open plan kitchen in an ESR home" fill sizes="(max-width:1024px) 90vw, 520px" className="object-cover" />
          </div>
          {/* highlighted overlap photo */}
          <div className="group absolute bottom-0 right-0 w-[52%] rounded-3xl bg-gradient-to-br from-[#f3dc8f] via-[#d9b45a] to-[#8fe0b0] p-[3px] shadow-[0_24px_50px_rgba(14,42,33,0.28)] transition-transform duration-500 ease-out-expo hover:-translate-y-2">
            <div className="overflow-hidden rounded-[1.35rem] border-[6px] border-white bg-white">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={img("photo-1564013799919-ab600027ffc6", 600)} alt="ESR family home exterior" fill sizes="300px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110" />
              </div>
              <p className="px-2 pb-1 pt-2 text-xs font-semibold text-ink">Our first homes · Kukatpally, 2008</p>
            </div>
          </div>
          <div className="absolute left-4 top-4 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur">
            <p className="text-3xl font-bold text-brand"><Counter to={18} /></p>
            <p className="text-xs text-muted">Years of experience</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">Our story</span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">From one street in Kukatpally to homes across two states</h2>
          <p className="mt-6 text-base text-muted">
            We began in 2008 with a simple idea: a builder that also sells its homes knows them best. That idea still guides us. Our architects, agents and property managers sit in the same office, so the people showing you a home know how it was built.
          </p>
          <p className="mt-4 text-base text-muted">
            Today our team lists more than 6,400 properties and has helped over 10,000 families buy, sell or rent.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-8">
            <div><dt className="text-xs text-muted">Properties</dt><dd className="text-2xl font-bold text-ink"><Counter to={6400} suffix="+" /></dd></div>
            <div><dt className="text-xs text-muted">Clients</dt><dd className="text-2xl font-bold text-ink"><Counter to={10000} suffix="+" /></dd></div>
            <div><dt className="text-xs text-muted">Cities</dt><dd className="text-2xl font-bold text-ink"><Counter to={3} /></dd></div>
          </dl>
        </Reveal>
      </section>

      {/* tagline */}
      <section className="bg-cream px-6 py-24">
        <TaglineReveal lines={["A home is the biggest decision", "most people make.", "We treat it that way, every time."]} />
      </section>

      {/* values */}
      <section className="mx-auto max-w-[1600px] px-6 lg:px-10 py-24">
        <Reveal>
          <h2 className="text-center text-3xl font-bold text-ink sm:text-4xl">What we stand for</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-base text-muted">Four promises we make to every buyer, seller and tenant.</p>
        </Reveal>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.08} className="group h-full rounded-2xl border border-line bg-white p-6 transition-all duration-500 ease-out-expo hover:-translate-y-2 hover:border-brand/40 hover:shadow-[0_20px_40px_rgba(27,122,71,0.10)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  <Icon size={24} />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm text-muted">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* team */}
      <TeamArc />
    </>
  );
}
