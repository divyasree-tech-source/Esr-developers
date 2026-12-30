"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight, MapPin } from "@phosphor-icons/react";
import { areas, cities, formatINR, img } from "@/lib/data";
import { Reveal } from "../Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

/* Highlights the neighbourhoods we sell in across Telangana and Andhra Pradesh. */
export function PopularLocations() {
  const [city, setCity] = useState<string>("");
  const list = areas.filter((a) => !city || a.city === city);
  const stackRef = useRef<HTMLUListElement>(null);
  const phone = usePhone();
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start 90px", "end end"] });

  return (
    <section className="mx-auto mt-24 max-w-[1600px] px-6 lg:px-10">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              <span className="h-px w-8 bg-muted/60" /> Telangana · Andhra Pradesh
            </p>
            <h2 className="mt-3 text-3xl font-bold text-ink sm:text-5xl">
              Popular <span className="text-brand">Locations.</span>
            </h2>
            <p className="mt-3 max-w-xl text-base text-muted">
              From Kondapur and Kukatpally in Hyderabad to Benz Circle in Vijayawada and Brodipet in Guntur.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 rounded-full border border-line bg-white p-1.5 shadow-sm" role="tablist" aria-label="Filter by city">
            {[{ name: "", state: "" }, ...cities].map((c) => {
              const on = city === c.name;
              return (
                <button
                  key={c.name || "all"}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setCity(c.name)}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${on ? "text-white" : "text-ink hover:text-brand"}`}
                >
                  {on && <motion.span layoutId="loc-pill" className="absolute inset-0 rounded-full bg-brand" transition={{ duration: 0.5, ease }} />}
                  <span className="relative">{c.name || "All cities"}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <motion.ul ref={stackRef} layout className="mt-10 grid gap-5 max-sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((a, i) => (
            <motion.li
              key={a.name}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease, delay: Math.min(i * 0.04, 0.3) }}
              className={`max-sm:sticky max-sm:top-[calc(84px+var(--i)*12px)] ${i === 0 && !city ? "sm:col-span-2 sm:row-span-2" : ""}`}
              style={{ ["--i" as string]: Math.min(i, 4) }}
            >
              <StackScale on={phone} progress={scrollYProgress} i={i} n={list.length}>
              <Link
                href={`/properties?q=${encodeURIComponent(a.name)}`}
                className="group relative flex h-full min-h-[240px] flex-col justify-end overflow-hidden rounded-3xl bg-forest p-6 text-white shadow-[0_16px_40px_rgba(14,42,33,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <Image
                  src={img(a.image, i === 0 && !city ? 1000 : 600)}
                  alt=""
                  fill
                  sizes={i === 0 && !city ? "(min-width: 1280px) 50vw, 100vw" : "(min-width: 1280px) 25vw, 50vw"}
                  className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,42,33,0.05)_20%,rgba(14,42,33,0.85)_100%)]" />

                <span className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">
                  <MapPin size={12} weight="fill" className="text-brand" /> {a.city}, {a.state}
                </span>
                <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-white group-hover:text-forest">
                  <ArrowUpRight size={18} weight="bold" />
                </span>

                <span className="relative">
                  <span className={`block font-semibold leading-tight ${i === 0 && !city ? "text-4xl" : "text-2xl"}`} style={{ fontFamily: "var(--font-display), Georgia, serif" }}>
                    {a.name}
                  </span>
                  <span className="mt-1 block text-sm text-white/75">{a.note}</span>
                  <span className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">{a.count} {a.count === 1 ? "home" : "homes"}</span>
                    {a.from !== undefined && <span className="rounded-full bg-[#8fe0b0] px-3 py-1 text-forest">From {formatINR(a.from)}</span>}
                  </span>
                </span>
              </Link>
              </StackScale>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}

/* Phones only: cards pin under the header and stack, each one shrinking and dimming
   a little as the next card slides up over it. */
function StackScale({ on, progress, i, n, children }: { on: boolean; progress: MotionValue<number>; i: number; n: number; children: ReactNode }) {
  const start = i / n;
  const scale = useTransform(progress, [start, 1], [1, 1 - (n - 1 - i) * 0.035]);
  const dim = useTransform(progress, [start, Math.min(start + 1 / n, 1)], [0, i === n - 1 ? 0 : 0.35]);
  if (!on) return <>{children}</>;
  return (
    <motion.div style={{ scale, transformOrigin: "50% 0%" }} className="relative h-full will-change-transform">
      {children}
      <motion.span aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 rounded-3xl bg-forest" />
    </motion.div>
  );
}

function usePhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px) and (prefers-reduced-motion: no-preference)");
    const update = () => setPhone(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return phone;
}
