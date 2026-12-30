"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CaretRight } from "@phosphor-icons/react";
import { img } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Counts up from 0 when scrolled into view */
export function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: to,
      duration: 2,
      ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => {
        el.textContent = obj.v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
      },
    });
  });
  return <span ref={ref}>0{suffix}</span>;
}

/* Words light up one by one as the block scrolls through the viewport */
export function TaglineReveal({ lines, className = "" }: { lines: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".tw",
          { opacity: 0.25 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
          }
        );
      });
    },
    { scope: ref }
  );
  return (
    <h2 ref={ref} className={`mx-auto max-w-[780px] text-center text-3xl font-semibold leading-tight text-ink sm:text-5xl ${className}`}>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(" ").map((w, i) => (
            <span key={i} className="tw inline-block pr-[0.25em]">{w}</span>
          ))}
        </span>
      ))}
    </h2>
  );
}

/* Shared hero for inner pages */
export function PageHero({ eyebrow, title, text, image, children }: { eyebrow: string; title: string; text: string; image: string; children?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".ph-bg", { scale: 1.2, duration: 1.8, ease: "expo.out" });
        gsap.from(".ph-in", { y: 32, opacity: 0, stagger: 0.1, duration: 1, ease: "expo.out", delay: 0.15 });
        gsap.to(".ph-bg", { yPercent: 15, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
      });
    },
    { scope: ref }
  );
  return (
    <section ref={ref} className="relative overflow-hidden bg-forest">
      <div className="ph-bg absolute inset-0">
        <Image src={img(image, 1800)} alt="" fill priority sizes="100vw" className="object-cover opacity-45" />
      </div>
      <div className="absolute inset-0 bg-forest/40" />
      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10 py-24 sm:py-32">
        <nav aria-label="Breadcrumb" className="ph-in flex items-center gap-2 text-sm text-white/70">
          <Link href="/" className="hover:text-white">Home</Link>
          <CaretRight size={12} />
          <span className="text-white">{eyebrow}</span>
        </nav>
        <h1 className="ph-in mt-4 max-w-[680px] text-4xl font-bold leading-tight text-white sm:text-6xl">{title}</h1>
        <p className="ph-in mt-6 max-w-[560px] text-lg text-white/80">{text}</p>
        {children && <div className="ph-in mt-8">{children}</div>}
      </div>
    </section>
  );
}
