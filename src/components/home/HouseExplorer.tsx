"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { HandPointing, X } from "@phosphor-icons/react";

type Spot = { id: string; label: string; x: number; y: number; title: string; text: string; spec: string };

/* Positions are percentages of the photo (x from the left, y from the top). */
const spots: Spot[] = [
  { id: "roof", label: "Roof", x: 60, y: 22, title: "Gabled roof", text: "Architectural shingles with steep gables that shed monsoon rain fast.", spec: "30 year warranty" },
  { id: "loft", label: "Loft", x: 24, y: 44, title: "Dormer loft", text: "A bright attic room above the garage, ready as a study or guest room.", spec: "180 sq ft" },
  { id: "bedroom", label: "Bedroom", x: 67, y: 40, title: "Master bedroom", text: "Twin windows face east for soft morning light and cross ventilation.", spec: "16 × 14 ft" },
  { id: "garage", label: "Garage", x: 25, y: 74, title: "Double garage", text: "Insulated two car garage with glazed panels and wall lanterns.", spec: "2 cars" },
  { id: "entry", label: "Entrance", x: 52.5, y: 68, title: "Front entrance", text: "Solid wood door with side light, opening onto a covered porch.", spec: "Smart lock ready" },
  { id: "porch", label: "Porch", x: 69, y: 66, title: "Covered porch", text: "Warm downlights, iron railings and room for a swing or two chairs.", spec: "26 × 8 ft" },
  { id: "garden", label: "Garden", x: 82, y: 90, title: "Front garden", text: "Landscaped lawn, flower beds and a young maple along the walkway.", spec: "1,100 sq ft" },
];

const ZOOM = 2.1;

export function HouseExplorer() {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Spot | null>(null);
  const leaveTimer = useRef<number | undefined>(undefined);

  // pointer driven 3D tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), { stiffness: 120, damping: 18 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 120, damping: 18 });
  const glareX = useTransform(mx, [-0.5, 0.5], ["20%", "80%"]);
  const glareY = useTransform(my, [-0.5, 0.5], ["10%", "90%"]);
  const glare = useTransform([glareX, glareY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.55), rgba(255,255,255,0) 45%)`);

  const onMove = (e: React.PointerEvent) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  const enter = (s: Spot) => { window.clearTimeout(leaveTimer.current); setActive(s); };
  const leave = () => { leaveTimer.current = window.setTimeout(() => setActive(null), 120); };

  return (
    <div className="flex h-full flex-col gap-5 p-5 sm:p-8">
      <div
        ref={stage}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative flex-1"
        style={{ perspective: "1400px" }}
      >
        <motion.div
          className="relative aspect-[2000/1411] w-full"
          style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        >
          {/* shadow under the floating photo */}
          <div className="absolute inset-x-8 -bottom-6 h-10 rounded-full bg-forest/30 blur-2xl" style={{ transform: "translateZ(-60px)" }} />

          {/* the photo, zooming into the active part */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl shadow-[0_30px_60px_rgba(14,42,33,0.28)] ring-1 ring-black/5">
            <motion.div
              className="absolute inset-0"
              animate={{ scale: active ? ZOOM : 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: active ? `${active.x}% ${active.y}%` : "50% 50%" }}
            >
              <Image
                src="/showcase/farmhouse.webp"
                alt="Two storey white farmhouse with a double garage, covered porch and front garden at dusk"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                draggable={false}
              />
              {/* spotlight: everything except the active part dims */}
              <motion.div
                className="absolute inset-0"
                animate={{ opacity: active ? 1 : 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: active
                    ? `radial-gradient(circle at ${active.x}% ${active.y}%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 7%, rgba(8,24,18,0.6) 16%)`
                    : "none",
                }}
              />
            </motion.div>
            {/* moving glare for a glassy 3D feel */}
            <motion.div
              className="pointer-events-none absolute inset-0 mix-blend-soft-light"
              style={{
                background: glare,
              }}
            />
          </div>

          {/* hotspots float above the photo */}
          <div className="absolute inset-0" style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}>
            {spots.map((s) => {
              const isActive = active?.id === s.id;
              const hidden = active && !isActive;
              return (
                <button
                  key={s.id}
                  type="button"
                  onPointerEnter={() => enter(s)}
                  onPointerLeave={leave}
                  onFocus={() => enter(s)}
                  onBlur={leave}
                  onClick={() => (isActive ? setActive(null) : enter(s))}
                  aria-label={`Highlight ${s.title}`}
                  aria-pressed={isActive}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 focus-visible:outline-none ${hidden ? "pointer-events-none opacity-0" : "opacity-100"}`}
                  style={{ left: `${s.x}%`, top: `${s.y}%` }}
                >
                  <span className="relative flex h-9 w-9 items-center justify-center">
                    {!active && <span className="absolute inset-0 animate-ping rounded-full bg-white/70" />}
                    <span
                      className={`relative flex items-center justify-center rounded-full border-2 border-white shadow-lg transition-all duration-500 ease-out-expo ${
                        isActive ? "h-16 w-16 bg-transparent ring-4 ring-[#f5b82e]/80" : "h-7 w-7 bg-brand group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-white/70"
                      }`}
                    >
                      {!isActive && <span className="h-2 w-2 rounded-full bg-white" />}
                    </span>
                  </span>
                  <span
                    className={`pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-semibold text-ink shadow transition-opacity duration-300 ${
                      active ? "opacity-0" : "opacity-0 group-hover:opacity-100 lg:opacity-100"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* detail card for the highlighted part */}
          <AnimatePresence>
            {active && (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`pointer-events-none absolute bottom-4 w-[min(300px,80%)] rounded-2xl bg-white/95 p-4 shadow-2xl backdrop-blur ${active.x > 50 ? "left-4" : "right-4"}`}
                style={{ transform: "translateZ(80px)" }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{active.label}</p>
                <p className="mt-1 text-lg font-semibold text-ink">{active.title}</p>
                <p className="mt-1 text-sm text-muted">{active.text}</p>
                <p className="mt-3 inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">{active.spec}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* part list: hover or tap to jump to a part */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 flex items-center gap-1.5 text-xs font-medium text-muted">
          <HandPointing size={16} /> Hover a part to zoom in
        </span>
        {spots.map((s) => (
          <button
            key={s.id}
            type="button"
            onPointerEnter={() => enter(s)}
            onPointerLeave={leave}
            onClick={() => (active?.id === s.id ? setActive(null) : enter(s))}
            aria-pressed={active?.id === s.id}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-300 active:scale-95 ${
              active?.id === s.id ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand hover:text-brand"
            }`}
          >
            {s.label}
          </button>
        ))}
        {active && (
          <button type="button" onClick={() => setActive(null)} aria-label="Reset view" className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-white text-muted transition-colors hover:text-ink">
            <X size={12} weight="bold" />
          </button>
        )}
      </div>
    </div>
  );
}
