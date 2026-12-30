"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, CaretLeft, CaretRight, CurrencyInr, Headset, Quotes, ShieldCheck, Star, ClipboardText } from "@phosphor-icons/react";
import { img, propertyTypes, testimonials } from "@/lib/data";
import { Reveal } from "../Reveal";
import { useLoopScroller } from "../useLoopScroller";

export function SectionHeader({ title, href, linkLabel = "View All", children }: { title: string; href?: string; linkLabel?: string; children?: ReactNode }) {
  return (
    <div className="mb-8 flex items-center justify-between gap-4">
      <h2 className="text-2xl font-bold text-ink sm:text-4xl">{title}</h2>
      {href && (
        <Link href={href} className="group flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-brand sm:text-base">
          {linkLabel}
          <ArrowRight size={16} weight="bold" className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
        </Link>
      )}
      {children}
    </div>
  );
}

/* ---------- Explore property types: infinite auto scroll ---------- */
export function PropertyTypes() {
  const COPIES = 6;
  const loop = Array.from({ length: COPIES }, () => propertyTypes).flat();
  const { viewport, track, handlers } = useLoopScroller({ speed: 45, hoverSpeed: 12, copies: COPIES });

  return (
    <section className="mx-auto mt-24 max-w-[1600px] px-6 lg:px-10">
      <Reveal>
        <SectionHeader title="Explore Property Types" href="/properties" />
        <div
          ref={viewport}
          {...handlers}
          className="relative cursor-grab select-none overflow-hidden active:cursor-grabbing [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]"
          style={{ touchAction: "pan-y" }}
        >
          <ul ref={track} className="flex w-max gap-2 py-4 will-change-transform">
            {loop.map((t, i) => {
              const copy = i < propertyTypes.length || i >= propertyTypes.length * 2; // only the second copy is focusable
              return (
                <li key={i} aria-hidden={copy}>
                  <Link
                    href={`/properties?type=${t.name}`}
                    tabIndex={copy ? -1 : 0}
                    draggable={false}
                    className="group flex w-[140px] flex-col items-center rounded-3xl p-2 text-center focus-visible:outline-2 focus-visible:outline-brand sm:w-[160px]"
                  >
                    <span className="relative block rounded-full bg-gradient-to-br from-[#f3dc8f] via-[#d9b45a] to-[#f3dc8f] p-[2px] shadow-[0_10px_24px_rgba(217,180,90,0.22)] transition-[transform,box-shadow] duration-500 ease-out-expo group-hover:-translate-y-1.5 group-hover:shadow-[0_18px_32px_rgba(27,122,71,0.22)]">
                      <span className="block rounded-full bg-white p-1">
                        <span className="relative block h-24 w-24 overflow-hidden rounded-full sm:h-28 sm:w-28">
                          <Image
                            src={img(t.photo, 300)}
                            alt={copy ? "" : `${t.name} on ESR Developers`}
                            fill
                            draggable={false}
                            sizes="112px"
                            className="pointer-events-none object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110"
                          />
                        </span>
                      </span>
                    </span>
                    <span className="mt-3 block text-xs font-bold uppercase tracking-[0.18em] text-ink transition-colors duration-300 group-hover:text-brand">
                      {t.name}
                    </span>
                    <span className="mt-1 block text-xs text-muted">{t.count}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Why choose ---------- */
const reasons = [
  { Icon: ShieldCheck, title: "Verified Listings", text: "Every home is checked in person, with clear titles and approved plans.", stat: "100% verified" },
  { Icon: CurrencyInr, title: "Best Price", text: "Live market data and honest negotiation so you never overpay.", stat: "Avg. 6.4% saved" },
  { Icon: Headset, title: "Expert Agents", text: "Local agents who know every street, ready on call any time.", stat: "24/7 support" },
  { Icon: ClipboardText, title: "Easy Process", text: "Paperwork, loans and registration handled for you, start to finish.", stat: "Keys in 30 days" },
];
const STEP_MS = 1800;

export function WhyChoose() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const last = reasons.length - 1;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a >= last ? 0 : a + 1)), STEP_MS);
    return () => clearInterval(id);
  }, [paused, last]);

  const progress = active / last;
  const restarting = active === 0;

  return (
    <section className="mx-auto mt-24 max-w-[1600px] px-6 lg:px-10">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-14 sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#f5b82e]/10 blur-3xl" />

          <div className="relative flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                <span className="h-px w-8 bg-white/40" /> Why ESR
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-5xl">
                Why Choose <span className="text-[#8fe0b0]">ESR Developers?</span>
              </h2>
            </div>
            <p className="max-w-md text-base text-white/70">Four promises we keep on every home, from the first visit to the day you get your keys.</p>
          </div>

          <ol
            className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            onPointerLeave={() => setPaused(false)}
          >
            {/* the line that runs through every step */}
            <div aria-hidden className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-8 hidden h-[3px] lg:block">
              <div className="absolute inset-0 rounded-full bg-white/15" />
              <div
                className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-gradient-to-r from-brand via-[#8fe0b0] to-[#f5b82e]"
                style={{
                  transform: `scaleX(${progress})`,
                  transition: restarting ? "transform 400ms cubic-bezier(0.22,1,0.36,1)" : `transform ${STEP_MS - 200}ms cubic-bezier(0.65,0,0.35,1)`,
                }}
              />
              <div
                className="absolute -top-[5px] h-[13px] w-[13px] -translate-x-1/2 rounded-full bg-white shadow-[0_0_0_6px_rgba(143,224,176,0.25),0_0_24px_6px_rgba(143,224,176,0.7)]"
                style={{
                  left: `${progress * 100}%`,
                  transition: restarting ? "left 400ms cubic-bezier(0.22,1,0.36,1)" : `left ${STEP_MS - 200}ms cubic-bezier(0.65,0,0.35,1)`,
                }}
              />
            </div>

            {reasons.map(({ Icon, title, text, stat }, i) => {
              const on = i === active;
              const passed = i <= active;
              return (
                <li key={title} className="relative" onPointerEnter={() => { setPaused(true); setActive(i); }}>
                  <Reveal delay={i * 0.1} y={28}>
                    <div className="flex flex-col items-center">
                      <span
                        className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 transition-all duration-500 ease-out-expo ${
                          on
                            ? "scale-110 border-[#8fe0b0] bg-brand text-white shadow-[0_0_0_8px_rgba(27,122,71,0.35)]"
                            : passed
                              ? "border-brand bg-forest-2 text-[#8fe0b0]"
                              : "border-white/20 bg-forest-2 text-white/60"
                        }`}
                      >
                        <Icon size={28} weight={on ? "fill" : "regular"} />
                      </span>
                      <span className={`mt-3 text-xs font-bold tracking-[0.2em] transition-colors duration-500 ${passed ? "text-[#8fe0b0]" : "text-white/40"}`}>
                        STEP {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <Link
                      href="/services"
                      className={`group mt-5 flex h-full flex-col rounded-3xl border p-6 transition-all duration-500 ease-out-expo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8fe0b0] ${
                        on
                          ? "-translate-y-2 border-[#8fe0b0]/60 bg-white shadow-[0_24px_50px_rgba(0,0,0,0.3)]"
                          : "border-white/10 bg-white/[0.06] hover:bg-white/10"
                      }`}
                    >
                      <span className={`text-xl font-semibold transition-colors duration-500 ${on ? "text-ink" : "text-white"}`}>{title}</span>
                      <span className={`mt-2 text-sm transition-colors duration-500 ${on ? "text-muted" : "text-white/65"}`}>{text}</span>
                      <span className="mt-6 flex items-center justify-between">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-500 ${on ? "bg-brand-soft text-brand" : "bg-white/10 text-white/80"}`}>{stat}</span>
                        <span className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-500 ease-out-expo group-hover:translate-x-1 ${on ? "bg-brand text-white" : "bg-white/10 text-white"}`}>
                          <ArrowRight size={16} weight="bold" />
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Testimonials ---------- */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(3);
  const max = Math.max(0, testimonials.length - perView);

  useEffect(() => {
    const update = () => setPerView(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i >= max ? 0 : i + 1)), 5000);
    return () => clearInterval(id);
  }, [max]);

  const go = (d: number) => setIndex((i) => Math.min(max, Math.max(0, i + d)));

  return (
    <section className="mx-auto mt-24 max-w-[1600px] px-6 lg:px-10">
      <Reveal>
        <SectionHeader title="What Our Clients Say">
          <div className="flex gap-2">
            <button onClick={() => go(-1)} disabled={index === 0} aria-label="Previous testimonials" className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white shadow-sm transition-all duration-300 hover:border-brand hover:text-brand disabled:opacity-40">
              <CaretLeft size={16} weight="bold" />
            </button>
            <button onClick={() => go(1)} disabled={index >= max} aria-label="Next testimonials" className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white shadow-sm transition-all duration-300 hover:border-brand hover:text-brand disabled:opacity-40">
              <CaretRight size={16} weight="bold" />
            </button>
          </div>
        </SectionHeader>
        <div className="overflow-hidden">
          <ul
            className="-mx-2 flex transition-transform duration-700 ease-out-expo"
            style={{ transform: `translateX(-${(index * 100) / perView}%)` }}
          >
            {testimonials.map((t) => (
              <li key={t.name} className="shrink-0 px-2" style={{ width: `${100 / perView}%` }}>
                <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-8 transition-shadow duration-500 hover:shadow-[0_16px_40px_rgba(16,24,40,0.08)]">
                  <div className="flex gap-4">
                    <Quotes size={28} weight="fill" className="shrink-0 text-brand" />
                    <blockquote className="text-base text-ink/80">{t.quote}</blockquote>
                  </div>
                  <figcaption className="mt-6 flex items-center justify-between">
                    <span className="flex items-center gap-3">
                      <Image src={img(t.avatar, 96)} alt={t.name} width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
                      <span>
                        <span className="block text-sm font-semibold text-ink">{t.name}</span>
                        <span className="block text-xs text-muted">{t.location}</span>
                      </span>
                    </span>
                    <span className="flex gap-0.5 text-amber-400" aria-label="Rated 5 out of 5">
                      {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} weight="fill" />)}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
