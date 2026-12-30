"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { CaretDown, MagnifyingGlass, MapPin } from "@phosphor-icons/react";
import { areas, cities, propertyTypes } from "@/lib/data";

export const priceOptions = [
  { label: "Any budget", value: "" },
  { label: "₹5 Lakh - ₹10 Lakh", value: "500000-1000000" },
  { label: "₹10 Lakh - ₹25 Lakh", value: "1000000-2500000" },
  { label: "₹25 Lakh - ₹40 Lakh", value: "2500000-4000000" },
  { label: "₹40 Lakh - ₹60 Lakh", value: "4000000-6000000" },
  { label: "₹60 Lakh - ₹80 Lakh", value: "6000000-8000000" },
  { label: "₹80 Lakh - ₹1 Cr", value: "8000000-10000000" },
  { label: "₹1 Cr - ₹2 Cr", value: "10000000-20000000" },
  { label: "₹2 Cr+", value: "20000000-999999999999" },
];

export function SearchBar() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (type) params.set("type", type);
    if (price) params.set("price", price);
    router.push(`/properties${params.size ? `?${params}` : ""}`);
  };

  return (
    <form
      onSubmit={submit}
      className="grid gap-4 rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(16,24,40,0.10)] sm:grid-cols-2 lg:grid-cols-[1.5fr_1.1fr_1.2fr_auto] lg:items-center"
      role="search"
    >
      <Field label="Location" htmlFor="s-loc">
        <datalist id="esr-areas">
          {areas.map((a) => <option key={a.name} value={a.name}>{`${a.name}, ${a.city}`}</option>)}
          {cities.map((c) => <option key={c.name} value={c.name}>{c.state}</option>)}
        </datalist>
        <input id="s-loc" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Kondapur, Vijayawada, Guntur…" list="esr-areas" className="w-full bg-transparent text-base text-ink outline-none placeholder:text-muted" />
        <MapPin size={18} className="shrink-0 text-ink" />
      </Field>
      <Field label="Property Type" htmlFor="s-type">
        <Select id="s-type" value={type} onChange={setType} options={[{ label: "Any Type", value: "" }, ...propertyTypes.map((t) => ({ label: t.name, value: t.name }))]} />
      </Field>
      <Field label="Price Range" htmlFor="s-price">
        <Select id="s-price" value={price} onChange={setPrice} options={priceOptions} />
      </Field>
      <button className="group flex h-16 items-center justify-center gap-3 rounded-xl bg-brand px-8 text-base font-semibold text-white transition-all duration-300 ease-out-expo hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/25 active:scale-[0.98] sm:col-span-2 lg:col-span-1">
        Search Properties
        <MagnifyingGlass size={18} weight="bold" className="transition-transform duration-500 ease-out-expo group-hover:rotate-12 group-hover:scale-110" />
      </button>
    </form>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-line px-4 py-3 transition-colors duration-300 focus-within:border-brand hover:border-brand/50">
      <label htmlFor={htmlFor} className="block text-sm text-muted">{label}</label>
      <div className="mt-1 flex items-center gap-2">{children}</div>
    </div>
  );
}

function Select({ id, value, onChange, options }: { id: string; value: string; onChange: (v: string) => void; options: { label: string; value: string }[] }) {
  return (
    <div className="relative w-full">
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-base text-ink outline-none">
        {options.map((o) => <option key={o.label} value={o.value}>{o.label}</option>)}
      </select>
      <CaretDown size={14} className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-ink" />
    </div>
  );
}
