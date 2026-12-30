import Link from "next/link";
import { brand } from "@/lib/data";

export function LogoMark({ className = "h-10 w-10", light = false }: { className?: string; light?: boolean }) {
  const c = light ? "#ffffff" : "#1b7a47";
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <path
        d="M6 21.5 24 6l18 15.5V40a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V21.5Z"
        stroke={c}
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path
        d="M31 30.5a7.5 7.5 0 1 1-1.6-4.7H18.2"
        stroke={light ? "#7fd3a5" : "#26a061"}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      aria-label={`${brand.name} home`}
    >
      <LogoMark light={light} className="h-10 w-10 transition-transform duration-500 ease-out-expo group-hover:-rotate-6" />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className={`text-xl font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>
          {brand.name}
        </span>
        <span className={`mt-1 text-xs ${light ? "text-white/70" : "text-muted"}`}>{brand.tagline}</span>
      </span>
    </Link>
  );
}
