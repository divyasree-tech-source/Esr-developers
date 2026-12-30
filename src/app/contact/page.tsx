import type { Metadata } from "next";
import { Clock, EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/Motion";
import { Reveal } from "@/components/Reveal";
import { brand } from "@/lib/data";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to an ESR Developers agent about buying, selling, renting or listing a property.",
};

const info = [
  { Icon: MapPin, title: "Visit us", lines: brand.address },
  { Icon: Phone, title: "Call us", lines: [brand.phone, "Mon to Sat, 9am to 7pm"], href: "tel:+919014280629" },
  { Icon: EnvelopeSimple, title: "Email us", lines: [brand.email, "Replies within one business day"], href: `mailto:${brand.email}` },
  { Icon: Clock, title: "Viewings", lines: ["Evenings and weekends", "available on request"] },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's find your next home together"
        text="Ask a question, book a viewing or list your property. A real agent reads every message."
        image="photo-1497366216548-37526070297c"
      />
      <section className="mx-auto grid max-w-[1600px] gap-8 px-6 lg:px-10 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {info.map(({ Icon, title, lines, href }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="group flex gap-4 rounded-2xl border border-line bg-white p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_16px_40px_rgba(27,122,71,0.10)]">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  <Icon size={24} />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-ink">{title}</h2>
                  {href ? (
                    <a href={href} className="mt-1 block text-sm font-medium text-brand hover:underline">{lines[0]}</a>
                  ) : (
                    <p className="mt-1 text-sm text-muted">{lines[0]}</p>
                  )}
                  <p className="text-sm text-muted">{lines[1]}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </section>
      <section className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-line">
            <iframe
              title="Map showing the ESR Developers office in Kondapur, Hyderabad"
              src="https://www.openstreetmap.org/export/embed.html?bbox=78.3440%2C17.4515%2C78.3840%2C17.4715&layer=mapnik&marker=17.4615%2C78.3640"
              className="h-[360px] w-full"
              loading="lazy"
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
