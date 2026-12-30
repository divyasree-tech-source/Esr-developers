"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bathtub, Bed, CalendarCheck, MagnifyingGlass, MapPin, Ruler, SlidersHorizontal, X } from "@phosphor-icons/react";
import { areas, cities, formatPrice, img, properties, propertyTypes, searchText, type Property } from "@/lib/data";
import { PropertyCard } from "@/components/PropertyCard";
import { priceOptions } from "@/components/home/SearchBar";

const ease = [0.22, 1, 0.36, 1] as const;

export function PropertiesBrowser() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [price, setPrice] = useState("");
  const [sort, setSort] = useState("featured");
  const [open, setOpen] = useState<Property | null>(null);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setQ(p.get("q") ?? "");
    setType(p.get("type") ?? "");
    setPrice(p.get("price") ?? "");
    const id = p.get("id");
    const match = id ? properties.find((x) => x.id === id) : undefined;
    if (match) setOpen(match);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const list = useMemo(() => {
    const [min, max] = price ? price.split("-").map(Number) : [0, Infinity];
    const r = properties.filter(
      (p) =>
        (!q || searchText(p).includes(q.trim().toLowerCase())) &&
        (!type || p.type === type) &&
        (!status || p.status === status) &&
        (!price || (p.status === "For Sale" && p.price >= min && p.price <= max))
    );
    if (sort === "low") r.sort((a, b) => a.price - b.price);
    if (sort === "high") r.sort((a, b) => b.price - a.price);
    if (sort === "size") r.sort((a, b) => b.sqft - a.sqft);
    return r;
  }, [q, type, status, price, sort]);

  const reset = () => { setQ(""); setType(""); setStatus(""); setPrice(""); };
  const sel = "h-11 rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none transition-colors duration-300 focus:border-brand hover:border-brand/50";

  return (
    <section className="mx-auto max-w-[1600px] px-6 lg:px-10">
      {/* type pills */}
      <div className="no-scrollbar -mt-7 flex gap-2 overflow-x-auto rounded-2xl bg-white p-2 shadow-[0_20px_60px_rgba(16,24,40,0.10)] relative z-10">
        {[{ name: "" }, ...propertyTypes].map((t) => {
          const active = type === t.name;
          return (
            <button
              key={t.name || "all"}
              onClick={() => setType(t.name)}
              className={`relative shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-colors duration-300 ${active ? "text-white" : "text-ink hover:bg-brand-soft"}`}
            >
              {active && <motion.span layoutId="type-pill" className="absolute inset-0 rounded-xl bg-brand" transition={{ duration: 0.5, ease }} />}
              <span className="relative">{t.name || "All properties"}</span>
            </button>
          );
        })}
      </div>

      {/* filters */}
      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1.2fr_1fr]">
        <label className="relative">
          <span className="sr-only">Search by area, city or property name</span>
          <datalist id="esr-areas-list">
            {areas.map((a) => <option key={a.name} value={a.name}>{`${a.name}, ${a.city}`}</option>)}
            {cities.map((c) => <option key={c.name} value={c.name}>{c.state}</option>)}
          </datalist>
          <MagnifyingGlass size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search area, city or property" list="esr-areas-list" className={`${sel} w-full pl-10`} />
        </label>
        <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)} className={sel}>
          <option value="">Buy or rent</option><option>For Sale</option><option>For Rent</option>
        </select>
        <select aria-label="Price range" value={price} onChange={(e) => setPrice(e.target.value)} className={sel}>
          {priceOptions.map((o) => <option key={o.label} value={o.value}>{o.value ? o.label : "Any price"}</option>)}
        </select>
        <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} className={sel}>
          <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="size">Largest first</option>
        </select>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-muted">
        <p aria-live="polite"><span className="font-semibold text-ink">{list.length}</span> properties found</p>
        <button onClick={reset} className="flex items-center gap-1 font-semibold text-brand hover:underline"><SlidersHorizontal size={16} /> Reset filters</button>
      </div>

      {list.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-2xl border border-dashed border-line bg-cream px-6 py-16 text-center">
          <MagnifyingGlass size={40} className="text-brand" />
          <h2 className="mt-4 text-xl font-semibold text-ink">No properties match these filters</h2>
          <p className="mt-2 max-w-sm text-sm text-muted">Try a wider price range or a nearby area. New listings arrive every week.</p>
          <button onClick={reset} className="mt-6 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark">Show all properties</button>
        </div>
      ) : (
        <motion.ul layout className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease }}
              >
                <PropertyCard p={p} onOpen={setOpen} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}

      {/* quick view */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={open.title}
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              className="grid max-h-[92vh] w-full max-w-4xl overflow-auto rounded-t-2xl bg-white sm:rounded-2xl md:grid-cols-2"
            >
              <div className="relative min-h-[260px]">
                <Image src={img(open.image, 1000)} alt={open.title} fill sizes="(max-width: 768px) 100vw, 450px" className="object-cover" />
                <span className="absolute left-4 top-4 rounded-md bg-white px-2 py-1 text-xs font-semibold">{open.status}</span>
              </div>
              <div className="relative p-6 sm:p-8">
                <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-4 top-4 rounded-full p-2 hover:bg-cream"><X size={20} /></button>
                <p className="text-xs font-semibold uppercase tracking-wide text-brand">{open.type}</p>
                <h2 className="mt-2 text-2xl font-semibold text-ink">{open.title}</h2>
                <p className="mt-1 flex items-center gap-1 text-sm text-muted"><MapPin size={16} /> {open.location}</p>
                <p className="mt-4 text-3xl font-bold text-brand">{formatPrice(open)}</p>
                <ul className="mt-6 grid grid-cols-3 gap-3 text-center text-sm">
                  {open.beds > 0 && <li className="rounded-lg bg-cream p-3"><Bed size={20} className="mx-auto text-brand" />{open.beds} beds</li>}
                  {open.baths > 0 && <li className="rounded-lg bg-cream p-3"><Bathtub size={20} className="mx-auto text-brand" />{open.baths} baths</li>}
                  <li className="rounded-lg bg-cream p-3"><Ruler size={20} className="mx-auto text-brand" />{open.sqft.toLocaleString("en-US")} sq ft</li>
                </ul>
                <p className="mt-6 text-sm text-muted">
                  A verified ESR Developers listing with up to date documents, inspected by our team. Book a private viewing and an agent will confirm a time within one business day.
                </p>
                <Link href="/contact" className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-dark">
                  <CalendarCheck size={18} /> Book a viewing
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
