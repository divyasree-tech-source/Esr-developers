"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLoopScroller } from "../useLoopScroller";
import { ArrowRight, ArrowsLeftRight, CaretLeft, CaretRight, Heart, MapPin } from "@phosphor-icons/react";
import { formatPrice, img, properties, type Property } from "@/lib/data";
import { Reveal } from "../Reveal";
import { useSaved } from "@/lib/saved";

const featured = properties.slice(0, 10);
const loop = [...featured, ...featured, ...featured];

const ribbon = [
  { t: "Verified homes", hi: false },
  { t: "Transparent ₹ pricing.", hi: true },
  { t: "Expert local agents", hi: false },
  { t: "Book a viewing in one step.", hi: true },
  { t: "Homes, villas, condos and land", hi: false },
  { t: "All in one place.", hi: true },
];

/* Featured properties on a bent, cylinder like track.
   Cards near the centre sit high and flat; cards towards the edges tilt and drop.
   It scrolls on its own, follows mouse drag and touch swipe, and the curved text below moves with it. */
export function FeaturedCarousel() {
  const textPath = useRef<SVGTextPathElement>(null);
  const layout = useRef({ centers: [] as number[], half: 0, inners: [] as HTMLElement[], textLen: 0 });

  // bend each card by its distance from the middle, using cached positions (no layout reads per frame)
  const bend = (pos: number) => {
    const l = layout.current;
    if (!l.half) return;
    for (let i = 0; i < l.inners.length; i++) {
      const d = Math.max(-1.6, Math.min(1.6, (l.centers[i] - pos - l.half) / l.half));
      if (Math.abs(d) >= 1.6) continue;
      l.inners[i].style.transform = `perspective(1400px) translate3d(0,${(d * d * 46).toFixed(2)}px,0) rotateZ(${(d * 5).toFixed(3)}deg) rotateY(${(-d * 14).toFixed(3)}deg) scale(${(1 - Math.abs(d) * 0.06).toFixed(4)})`;
    }
    if (textPath.current && l.textLen > 0) textPath.current.setAttribute("startOffset", String(-((pos * 0.6) % l.textLen)));
  };

  const { viewport, track, handlers, nudge } = useLoopScroller({ speed: 60, hoverSpeed: 0, onFrame: bend });
  const [ready, setReady] = useState(false);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const vp = viewport.current;
    const tr = track.current;
    if (!vp || !tr) return;
    const measure = () => {
      const items = Array.from(tr.children) as HTMLElement[];
      layout.current.inners = items.map((li) => li.firstElementChild as HTMLElement);
      layout.current.centers = items.map((li) => li.offsetLeft + li.offsetWidth / 2);
      layout.current.half = vp.clientWidth / 2;
      setNarrow(vp.clientWidth < 768);
      if (textPath.current) layout.current.textLen = textPath.current.getComputedTextLength() / 2;
    };
    measure();
    setReady(true);
    const ro = new ResizeObserver(measure);
    ro.observe(vp);
    ro.observe(tr);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [viewport, track]);

  return (
    <section className="mt-24 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                <span className="h-px w-8 bg-muted/60" /> Handpicked for you
              </p>
              <h2 className="mt-3 text-3xl font-bold text-ink sm:text-5xl">
                Featured <span className="text-brand">Properties.</span>
              </h2>
            </div>
            <div className="flex flex-col items-end gap-3">
              <Link href="/properties" className="group flex items-center gap-2 text-base font-semibold text-brand">
                View All Properties
                <ArrowRight size={16} weight="bold" className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
              </Link>
              <div className="flex items-center gap-3">
                <span className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted sm:flex">
                  <ArrowsLeftRight size={14} /> Drag to explore
                </span>
                <button onClick={() => nudge(-1)} aria-label="Previous properties" className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white shadow-sm transition-all duration-300 hover:border-brand hover:text-brand active:scale-95">
                  <CaretLeft size={16} weight="bold" />
                </button>
                <button onClick={() => nudge(1)} aria-label="Next properties" className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white shadow-sm transition-all duration-300 hover:border-brand hover:text-brand active:scale-95">
                  <CaretRight size={16} weight="bold" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* bent card track */}
      <div
        ref={viewport}
        {...handlers}
        className={`relative mt-10 cursor-grab select-none pb-16 pt-6 transition-opacity duration-700 active:cursor-grabbing ${ready ? "opacity-100" : "opacity-0"}`}
        style={{ touchAction: "pan-y" }}
      >
        <ul ref={track} className="flex w-max gap-6 will-change-transform">
          {loop.map((p, i) => (
            <li key={i} aria-hidden={i < featured.length || i >= featured.length * 2} className="w-[260px] shrink-0 sm:w-[300px]">
              <div className="will-change-transform" style={{ transformOrigin: "50% 100%" }}>
                <BentCard p={p} n={(i % featured.length) + 1} hidden={i < featured.length || i >= featured.length * 2} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* curved moving text that follows the bend */}
      <div className="pointer-events-none relative -mt-10 select-none" aria-hidden>
        <svg viewBox="0 0 1600 140" preserveAspectRatio={narrow ? "xMidYMid slice" : "none"} className="h-16 w-full sm:h-32">
          <path id="feat-curve" d="M -40 120 Q 800 -20 1640 120" fill="none" />
          <text className="fill-ink text-[34px] font-bold" style={{ fontFamily: "var(--font-display), Georgia, serif" }}>
            <textPath ref={textPath} href="#feat-curve" startOffset="0">
              {[0, 1].map((k) =>
                ribbon.map((r, j) => (
                  <tspan key={`${k}-${j}`} className={r.hi ? "fill-brand" : "fill-ink"}>
                    {r.t}
                    <tspan className="fill-[#d9b45a]">{"  ✦  "}</tspan>
                  </tspan>
                ))
              )}
            </textPath>
          </text>
        </svg>
      </div>
    </section>
  );
}

function BentCard({ p, n, hidden }: { p: Property; n: number; hidden: boolean }) {
  const { has, toggle } = useSaved();
  const saved = has(p.id);
  return (
    <article className="group relative h-[400px] overflow-hidden rounded-3xl bg-forest shadow-[0_24px_50px_rgba(14,42,33,0.25)] sm:h-[440px]">
      <Image
        src={img(p.image, 700)}
        alt={`${p.title} in ${p.location}`}
        fill
        draggable={false}
        sizes="300px"
        className="pointer-events-none object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,42,33,0)_35%,rgba(14,42,33,0.75)_68%,rgba(14,42,33,0.95)_100%)]" />

      <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
        <span className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest/80 text-xs font-bold text-white backdrop-blur">
            {String(n).padStart(2, "0")}
          </span>
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">{p.status}</span>
        </span>
        <button
          onClick={(e) => { e.preventDefault(); toggle(p.id); }}
          tabIndex={hidden ? -1 : 0}
          aria-label={saved ? `Remove ${p.title} from saved` : `Save ${p.title}`}
          aria-pressed={saved}
          className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur transition-transform duration-300 hover:scale-110 active:scale-95"
        >
          <Heart size={18} weight={saved ? "fill" : "regular"} className={`transition-transform duration-300 ${saved ? "scale-110 text-red-500" : "text-ink"}`} />
        </button>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{p.type}</p>
        <h3 className="mt-2 text-2xl font-semibold leading-tight" style={{ fontFamily: "var(--font-display), Georgia, serif" }}>
          <Link href={`/properties?id=${p.id}`} tabIndex={hidden ? -1 : 0} draggable={false} className="after:absolute after:inset-0 focus-visible:outline-none">
            {p.title}
          </Link>
        </h3>
        <p className="mt-2 flex items-center gap-1 text-sm text-white/75">
          <MapPin size={14} /> {p.location}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-2xl font-bold text-[#8fe0b0]">{formatPrice(p)}</p>
          <Link
            href={`/properties?id=${p.id}`}
            tabIndex={hidden ? -1 : 0}
            draggable={false}
            aria-label={`View ${p.title}`}
            className="relative z-10 flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white backdrop-blur transition-all duration-300 ease-out-expo hover:border-white hover:bg-white hover:text-forest group-hover:border-white/60 group-hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8fe0b0] active:scale-95 active:bg-[#8fe0b0] active:text-forest"
          >
            View <ArrowRight size={14} weight="bold" className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
