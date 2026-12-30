"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Heart, MapPin, X } from "@phosphor-icons/react";
import { formatPrice, img, properties } from "@/lib/data";
import { useSaved } from "@/lib/saved";

const ease = [0.22, 1, 0.36, 1] as const;

/* Heart in the top bar: shows how many homes are saved and opens the saved list. */
export function SavedMenu() {
  const { ids, remove } = useSaved();
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(0);
  const prev = useRef(ids.length);
  const wrap = useRef<HTMLDivElement>(null);
  const items = ids.map((id) => properties.find((p) => p.id === id)).filter((p) => p !== undefined);

  // pop the badge whenever a home is added
  useEffect(() => {
    if (ids.length > prev.current) setBump((b) => b + 1);
    prev.current = ids.length;
  }, [ids.length]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative">
      <motion.button
        key={`heart-${bump}`}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={`Saved properties, ${items.length} saved`}
        aria-expanded={open}
        initial={bump ? { scale: 1.35 } : false}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 14 }}
        className={`relative flex rounded-full p-2 transition-colors duration-300 hover:bg-brand-soft hover:text-brand ${items.length ? "text-red-500" : "text-ink"}`}
      >
        <Heart size={24} weight={items.length ? "fill" : "regular"} />
        <AnimatePresence>
          {items.length > 0 && (
            <motion.span
              key={items.length}
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 18 }}
              className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-bold leading-none text-white ring-2 ring-white"
            >
              {items.length}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.35, ease }}
            className="absolute right-0 top-full z-[70] mt-3 w-[min(380px,calc(100vw-2rem))] origin-top-right overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_rgba(16,24,40,0.18)]"
            role="dialog"
            aria-label="Saved properties"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <p className="text-base font-semibold text-ink">Saved homes</p>
              <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand">{items.length}</span>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-col items-center px-6 py-10 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <Heart size={22} />
                </span>
                <p className="mt-3 text-sm font-semibold text-ink">No saved homes yet</p>
                <p className="mt-1 text-sm text-muted">Tap the heart on any property to keep it here.</p>
              </div>
            ) : (
              <ul className="max-h-[360px] overflow-y-auto p-2">
                <AnimatePresence initial={false}>
                  {items.map((p) => (
                    <motion.li
                      key={p.id}
                      layout
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.35, ease }}
                      className="group relative flex items-center gap-3 rounded-xl p-2 transition-colors duration-300 hover:bg-cream"
                    >
                      <span className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg">
                        <Image src={img(p.image, 200)} alt="" fill sizes="64px" className="object-cover" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <Link
                          href={`/properties?id=${p.id}`}
                          onClick={() => setOpen(false)}
                          className="block truncate text-sm font-semibold text-ink after:absolute after:inset-0 focus-visible:outline-none"
                        >
                          {p.title}
                        </Link>
                        <span className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                          <MapPin size={12} /> {p.location}
                        </span>
                        <span className="mt-0.5 block text-sm font-bold text-brand">{formatPrice(p)}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => remove(p.id)}
                        aria-label={`Remove ${p.title} from saved`}
                        className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-white hover:text-red-500"
                      >
                        <X size={14} weight="bold" />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}

            <Link
              href="/properties"
              onClick={() => setOpen(false)}
              className="group flex items-center justify-center gap-2 border-t border-line px-5 py-3 text-sm font-semibold text-brand transition-colors duration-300 hover:bg-brand-soft"
            >
              Browse all properties
              <ArrowRight size={14} weight="bold" className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
