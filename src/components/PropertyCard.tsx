"use client";

import Image from "next/image";
import Link from "next/link";
import { Bathtub, Bed, Heart, MapPin, Ruler } from "@phosphor-icons/react";
import { formatPrice, img, type Property } from "@/lib/data";
import { useSaved } from "@/lib/saved";

export function PropertyCard({ p, onOpen, href }: { p: Property; onOpen?: (p: Property) => void; href?: string }) {
  const { has, toggle } = useSaved();
  const saved = has(p.id);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(16,24,40,0.10)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={img(p.image, 700)}
          alt={`${p.title} in ${p.location}`}
          fill
          sizes="(max-width: 768px) 85vw, 400px"
          className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110"
        />
        <span className="absolute left-4 top-4 rounded-md bg-white px-3 py-1 text-sm font-semibold text-ink shadow-sm">{p.status}</span>
        <button
          onClick={() => toggle(p.id)}
          aria-label={saved ? `Remove ${p.title} from saved` : `Save ${p.title}`}
          aria-pressed={saved}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 shadow-sm transition-transform duration-300 ease-out-expo hover:scale-110 active:scale-95"
        >
          <Heart size={20} weight={saved ? "fill" : "regular"} className={saved ? "text-red-500" : "text-ink"} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-ink">
          {href ? (
            <Link href={href} className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-brand">
              {p.title}
            </Link>
          ) : (
            <button onClick={() => onOpen?.(p)} className="text-left after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-brand">
              {p.title}
            </button>
          )}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted">
          <MapPin size={16} /> {p.location}
        </p>
        <p className="mt-4 text-2xl font-bold text-brand">{formatPrice(p)}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4 text-sm text-muted [&>span]:whitespace-nowrap">
          {p.beds > 0 && (
            <span className="flex items-center gap-1"><Bed size={18} /> {p.beds} Beds</span>
          )}
          {p.baths > 0 && (
            <span className="flex items-center gap-1"><Bathtub size={18} /> {p.baths} Baths</span>
          )}
          <span className="flex items-center gap-1"><Ruler size={18} /> {p.sqft.toLocaleString("en-US")} sq ft</span>
        </div>
      </div>
    </article>
  );
}
