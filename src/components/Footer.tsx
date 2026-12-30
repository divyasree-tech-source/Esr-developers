import Link from "next/link";
import { EnvelopeSimple, FacebookLogo, Heart, InstagramLogo, LinkedinLogo, MapPin, Phone, XLogo } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "./Logo";
import { brand, navLinks, propertyTypes } from "@/lib/data";

const company = [
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/about#team" },
  { label: "Services", href: "/services" },
  { label: "FAQ", href: "/services#faq" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { label: "Facebook", Icon: FacebookLogo },
  { label: "Instagram", Icon: InstagramLogo },
  { label: "LinkedIn", Icon: LinkedinLogo },
  { label: "X", Icon: XLogo },
];

export function Footer() {
  return (
    <footer className="mt-4 bg-forest text-white">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-6 lg:px-10 pb-8 pt-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-[220px] text-sm text-white/75">Your trusted partner in finding the perfect property.</p>
          <ul className="mt-6 flex gap-4">
            {socials.map(({ label, Icon }) => (
              <li key={label}>
                <a
                  href="https://example.com"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
                >
                  <Icon size={20} weight="fill" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterCol title="Quick Links" links={navLinks} />
        <FooterCol title="Property Types" links={propertyTypes.map((t) => ({ label: t.name, href: `/properties?type=${t.name}` }))} />
        <FooterCol title="Company" links={company} />

        <div>
          <h3 className="text-base font-semibold">Contact Us</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0" />{brand.address[0]}<br />{brand.address[1]}</li>
            <li className="flex gap-3"><Phone size={18} className="shrink-0" /><a href="tel:+919014280629" className="hover:text-white">{brand.phone}</a></li>
            <li className="flex gap-3"><EnvelopeSimple size={18} className="shrink-0" /><a href={`mailto:${brand.email}`} className="hover:text-white">{brand.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-2 border-t border-white/10 px-6 lg:px-10 py-6 text-xs text-white/70 sm:flex-row">
        <p>© 2026 {brand.name}. All rights reserved.</p>
        <p className="flex items-center gap-1">Designed with <Heart size={14} weight="fill" className="text-red-500" /> for your dream home</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-base font-semibold">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm text-white/80">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="inline-block transition-all duration-300 ease-out-expo hover:translate-x-1 hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
