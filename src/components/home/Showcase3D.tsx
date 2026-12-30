"use client";

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { HouseExplorer } from "./HouseExplorer";
import { Counter } from "../Motion";
import { Reveal } from "../Reveal";

const stats = [
  { to: 6400, suffix: "+", label: "Properties listed" },
  { to: 10000, suffix: "+", label: "Happy clients" },
  { to: 18, suffix: "", label: "Years building homes" },
  { to: 4.9, suffix: "/5", label: "Average rating", decimals: 1 },
];

export function Showcase3D() {
  return (
    <section className="mx-auto mt-16 max-w-[1600px] px-6 lg:px-10">
      <div className="grid items-center gap-8 overflow-hidden rounded-2xl border border-line bg-white lg:grid-cols-2">
        <div className="p-8 sm:p-12">
          <Reveal>
            <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">Built by ESR Developers</span>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">
              Walk around your next home
              <br className="hidden sm:block" /> before you visit
            </h2>
            <p className="mt-4 max-w-md text-base text-muted">
              Move your mouse to turn the house in 3D, then hover any part to zoom in and see what it offers, from the garage to the garden.
            </p>
            <Link href="/services" className="group mt-6 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-brand-dark active:scale-[0.98]">
              See our services
              <ArrowRight size={16} weight="bold" className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <dl className="mt-10 grid grid-cols-2 gap-6">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} y={24}>
                <dt className="text-sm text-muted">{s.label}</dt>
                <dd className="mt-1 text-3xl font-bold text-ink">
                  <Counter to={s.to} suffix={s.suffix} decimals={s.decimals} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <div className="relative h-full bg-cream">
          <HouseExplorer />
        </div>
      </div>
    </section>
  );
}
