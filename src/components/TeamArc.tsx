"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { ArrowRight, MapPin } from "@phosphor-icons/react";
import { img, team } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;
const STEP_DEG = 21; // angle between two portraits
const STEP_MS = 4000; // time for the arc to move by one person
const N = team.length;

/* wrap i - offset into the range [-N/2, N/2) so the ring loops forever */
const slot = (i: number, offset: number) => {
  let d = (i - offset) % N;
  if (d < -N / 2) d += N;
  if (d >= N / 2) d -= N;
  return d;
};

export function TeamArc() {
  const offset = useMotionValue(0);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [size, setSize] = useState({ r: 620, w: 168, h: 208 });
  const running = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    const fit = () => {
      const w = window.innerWidth;
      setSize(w < 640 ? { r: 360, w: 112, h: 140 } : w < 1024 ? { r: 500, w: 140, h: 176 } : { r: 620, w: 168, h: 208 });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useMotionValueEvent(offset, "change", (v) => setActive(((Math.round(v) % N) + N) % N));

  // drift around the arc continuously; ease to a stop while the pointer is over the team
  const hoverRef = useRef(false);
  const picking = useRef(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    let vel = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = reduce || hoverRef.current ? 0 : 1000 / STEP_MS; // one person every STEP_MS
      vel += (target - vel) * Math.min(1, dt * 3);
      if (!picking.current && Math.abs(vel) > 0.0005) offset.set(offset.get() + vel * dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [offset]);
  useEffect(() => { hoverRef.current = hovered !== null; }, [hovered]);

  const goTo = (i: number) => {
    const d = slot(i, offset.get());
    running.current?.stop();
    picking.current = true;
    running.current = animate(offset, Math.round(offset.get() + d), { duration: 0.9, ease, onComplete: () => { picking.current = false; } });
  };

  const shown = team[hovered ?? active];
  const top = 40 + size.h / 2; // y of the front portrait's centre
  const tickR = size.r - size.h / 2 - 34;

  return (
    <section id="team" className="relative scroll-mt-24 overflow-hidden bg-cream pb-20 pt-10">
      <div className="relative mx-auto max-w-[1600px]" style={{ height: top + size.h / 2 + 70 + 520 }}>
        {/* ticked arc under the portraits */}
        <svg
          aria-hidden
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 text-ink/25"
          style={{ top: top + size.r - tickR - 8, width: tickR * 2 + 16, height: tickR + 16 }}
          viewBox={`${-tickR - 8} ${-tickR - 8} ${tickR * 2 + 16} ${tickR + 16}`}
        >
          {Array.from({ length: 121 }, (_, k) => {
            const a = ((-78 + k * 1.3) * Math.PI) / 180;
            const long = k % 10 === 0;
            const r1 = tickR, r2 = tickR - (long ? 16 : 9);
            return (
              <line key={k} x1={(Math.sin(a) * r1).toFixed(2)} y1={(-Math.cos(a) * r1).toFixed(2)} x2={(Math.sin(a) * r2).toFixed(2)} y2={(-Math.cos(a) * r2).toFixed(2)}
                stroke="currentColor" strokeWidth={long ? 1.4 : 0.9} className={long ? "text-brand/50" : ""} />
            );
          })}
          <path d={`M ${(-Math.sin(1.36) * (tickR + 6)).toFixed(2)} ${(-Math.cos(1.36) * (tickR + 6)).toFixed(2)} A ${tickR + 6} ${tickR + 6} 0 0 1 ${(Math.sin(1.36) * (tickR + 6)).toFixed(2)} ${(-Math.cos(1.36) * (tickR + 6)).toFixed(2)}`}
            fill="none" stroke="currentColor" strokeWidth="1" className="text-[#d9b45a]/60" />
        </svg>

        {/* portraits riding the arc */}
        <div className="absolute left-1/2" style={{ top: top + size.r }}>
          {team.map((m, i) => (
            <Portrait
              key={m.name}
              i={i}
              offset={offset}
              r={size.r}
              w={size.w}
              h={size.h}
              isActive={i === active && hovered === null}
              isHovered={hovered === i}
              onEnter={() => setHovered(i)}
              onLeave={() => setHovered(null)}
              onPick={() => goTo(i)}
              name={m.name}
              role={m.role}
              avatar={m.avatar}
            />
          ))}
        </div>

        {/* centre copy and the highlighted person */}
        <div className="absolute inset-x-0 px-6 text-center" style={{ top: top + size.h / 2 + 70 }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-ink shadow-sm">
            <span className="text-[#d9b45a]">✦</span> Meet our team
          </span>
          <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-semibold leading-tight text-ink sm:text-6xl">
            The people behind <span className="text-brand">every ESR home.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted">
            From your first site visit to the day you get your keys, this is the team looking after you. Hover a portrait to meet them.
          </p>

          <div className="mx-auto mt-8 h-28 max-w-md" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={shown.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease }}
              >
                <p className="text-xl font-semibold text-ink">{shown.name}</p>
                <p className="mt-1 flex items-center justify-center gap-2 text-sm font-semibold text-brand">
                  {shown.role}
                  <span className="h-1 w-1 rounded-full bg-muted" />
                  <span className="flex items-center gap-1 text-muted"><MapPin size={13} /> {shown.city}</span>
                </p>
                <p className="mt-2 text-sm text-muted">{shown.bio}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <Link href="/contact" className="group mt-2 inline-flex items-center gap-2 rounded-full bg-brand py-3 pl-6 pr-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-brand-dark active:scale-[0.98]">
            Talk to our team
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
              <ArrowRight size={14} weight="bold" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function Portrait({
  i, offset, r, w, h, isActive, isHovered, onEnter, onLeave, onPick, name, role, avatar,
}: {
  i: number; offset: MotionValue<number>; r: number; w: number; h: number; isActive: boolean; isHovered: boolean;
  onEnter: () => void; onLeave: () => void; onPick: () => void; name: string; role: string; avatar: string;
}) {
  const angle = useTransform(offset, (o) => slot(i, o) * STEP_DEG);
  const transform = useTransform(angle, (a) => `rotate(${a}deg) translateY(${-r}px) scale(${1 - Math.min(Math.abs(a), 60) / 400})`);
  const opacity = useTransform(angle, (a) => Math.max(0, Math.min(1, (82 - Math.abs(a)) / 22)));
  const zIndex = useTransform(angle, (a) => 100 - Math.round(Math.abs(a)));

  return (
    <motion.button
      type="button"
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      onClick={onPick}
      aria-label={`${name}, ${role}`}
      className="group absolute focus-visible:outline-none"
      style={{ left: -w / 2, top: -h / 2, width: w, height: h, transform, opacity, zIndex }}
    >
      <span
        className={`relative block h-full w-full rounded-[1.6rem] bg-white p-[5px] transition-[box-shadow,transform] duration-500 ease-out-expo ${
          isHovered ? "-translate-y-3 shadow-[0_28px_50px_rgba(14,42,33,0.30)]" : isActive ? "shadow-[0_22px_44px_rgba(27,122,71,0.28)]" : "shadow-[0_14px_30px_rgba(16,24,40,0.14)]"
        } group-focus-visible:ring-4 group-focus-visible:ring-brand/50`}
      >
        <span className={`absolute inset-0 rounded-[1.6rem] ring-2 transition-colors duration-500 ${isActive || isHovered ? "ring-[#d9b45a]" : "ring-transparent"}`} />
        <span className="relative block h-full w-full overflow-hidden rounded-[1.3rem] bg-gradient-to-b from-[#efe6d2] to-[#e3d6b8]">
          <Image src={img(avatar, 400)} alt="" fill sizes="170px" draggable={false} className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110" />
          <span
            className={`absolute inset-x-2 bottom-2 rounded-xl bg-white/92 px-2 py-1.5 text-left backdrop-blur transition-all duration-400 ease-out-expo ${
              isHovered ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            <span className="block truncate text-xs font-semibold text-ink">{name}</span>
            <span className="block truncate text-[11px] text-brand">{role}</span>
          </span>
        </span>
      </span>
    </motion.button>
  );
}
