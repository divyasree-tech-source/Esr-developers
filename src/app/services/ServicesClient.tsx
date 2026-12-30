"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarCheck, Handshake, Key, MagnifyingGlass, Plus } from "@phosphor-icons/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps = [
  { Icon: MagnifyingGlass, title: "Search", text: "Tell us what you need or browse verified listings with live filters." },
  { Icon: CalendarCheck, title: "Visit", text: "Take a 3D tour, then book a private viewing at a time that suits you." },
  { Icon: Handshake, title: "Offer", text: "Your agent prepares the offer, negotiates and coordinates the paperwork." },
  { Icon: Key, title: "Move in", text: "Sign, collect your keys and get a 30 day check in call from our team." },
];

export function ProcessSteps() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".proc-line", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 75%", end: "bottom 60%", scrub: 0.5 } });
        gsap.from(".proc-step", { y: 40, opacity: 0, stagger: 0.15, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 75%", once: true } });
      });
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className="relative mt-16">
      <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-0.5 bg-line lg:block">
        <div className="proc-line h-full origin-left bg-brand" />
      </div>
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ Icon, title, text }, i) => (
          <li key={title} className="proc-step relative text-center">
            <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-cream bg-brand text-white shadow-lg shadow-brand/25">
              <Icon size={28} />
              <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-brand shadow">{i + 1}</span>
            </span>
            <h3 className="mt-6 text-lg font-semibold text-ink">{title}</h3>
            <p className="mx-auto mt-2 max-w-[240px] text-sm text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

const faqs = [
  { q: "How do you verify a listing?", a: "An ESR agent visits every property, checks ownership records and confirms the price and condition before the listing goes live." },
  { q: "Do I pay anything to search or view homes?", a: "No. Searching, 3D tours and private viewings are free for buyers and tenants." },
  { q: "What does it cost to sell with ESR Developers?", a: "Our commission is agreed up front in writing and includes photography, 3D tours and marketing. There are no extra listing fees." },
  { q: "How quickly can I move into a rental?", a: "Most tenants move in within 7 to 10 days once documents are approved." },
  { q: "Can you help me get a mortgage?", a: "Yes. We compare offers from partner lenders and can usually get you pre approved within 48 hours." },
  { q: "Which cities do you cover?", a: "We have offices in Kondapur and Gachibowli in Hyderabad, plus Vijayawada and Guntur in Andhra Pradesh, with partner agents across both states." },
  { q: "Do you handle registration and documents?", a: "Yes. Our team prepares the sale deed, arranges stamp duty payment and books your slot at the sub registrar office." },
  { q: "Can I book a viewing outside office hours?", a: "Yes. Evening and weekend viewings are available for most properties. Choose a time on the contact form." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="space-y-4">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <motion.li
            key={f.q}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: Math.min(i * 0.05, 0.3) }}
            className={`group rounded-2xl border bg-white transition-all duration-500 ease-out-expo ${
              isOpen
                ? "border-brand/40 shadow-[0_20px_44px_rgba(27,122,71,0.12)]"
                : "border-line hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_16px_36px_rgba(16,24,40,0.08)]"
            }`}
          >
            <h3>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                className="flex w-full items-center gap-4 rounded-2xl p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:gap-5 sm:p-6"
              >
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors duration-300 ${isOpen ? "bg-brand text-white" : "bg-brand-soft text-brand group-hover:bg-brand group-hover:text-white"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={`flex-1 text-base font-semibold transition-colors duration-300 sm:text-lg ${isOpen ? "text-brand" : "text-ink group-hover:text-brand"}`}>{f.q}</span>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-out-expo ${isOpen ? "rotate-45 border-brand bg-brand text-white" : "border-line text-brand group-hover:border-brand"}`}>
                  <Plus size={18} weight="bold" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-${i}`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-6 text-base text-muted sm:pl-[5.5rem] sm:pr-20">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </ul>
  );
}
