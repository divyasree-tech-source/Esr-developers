"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, HouseLine, PlayCircle, Plus, Star } from "@phosphor-icons/react";
import { img } from "@/lib/data";
import { SearchBar } from "./SearchBar";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ease = [0.22, 1, 0.36, 1] as const;
const SLIDE_MS = 3500;

/* Each slide: a short first line, then a highlighted phrase that types itself out */
const slides = [
  {
    image: "/hero/dusk-modern-house.webp",
    mobile: "/hero/mobile-dusk-modern-house.webp",
    focus: "object-[50%_100%]",
    alt: "Modern two storey house with glowing glass walls at dusk",
    line1: "Find a Home That Fits",
    highlight: "Your Dream Lifestyle",
    text: "Explore thousands of verified properties and find a place you'll love to call home.",
    card: { title: "Modern Villa", place: "Jubilee Hills, Hyderabad", price: "₹12.5 Cr" },
  },
  {
    image: "/hero/oceanfront-villa.webp",
    mobile: "/hero/mobile-oceanfront-villa.webp",
    focus: "object-[70%_100%]",
    alt: "Oceanfront villa with an infinity pool at sunset",
    line1: "Wake Up Every Day to",
    highlight: "Calm Ocean Views",
    text: "Coastal villas with infinity pools, open terraces and the sea right outside your window.",
    card: { title: "Sea View Villa", place: "Rushikonda, Visakhapatnam", price: "₹6.8 Cr" },
  },
  {
    image: "/hero/garden-glass-house.webp",
    mobile: "/hero/mobile-garden-glass-house.webp",
    focus: "object-[55%_100%]",
    alt: "Glass fronted modern home with a landscaped garden in the evening",
    line1: "Modern Homes Designed",
    highlight: "Around Your Family",
    text: "Light filled rooms, private gardens and smart layouts designed for the way your family lives.",
    card: { title: "Garden Glass House", place: "Kokapet, Hyderabad", price: "₹4.2 Cr" },
  },
];

const avatars = ["photo-1438761681033-6461ffad8d80", "photo-1507003211169-0a1dd7228f2d", "photo-1500648767791-00dcc994a43e"];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const s = slides[index];

  useEffect(() => {
    const id = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(id);
  }, [index]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-fade", { y: 24, opacity: 0, stagger: 0.1, duration: 1.1, ease: "expo.out", delay: 0.4 });
        gsap.from(".hero-search", { y: 40, opacity: 0, duration: 1.1, ease: "expo.out", delay: 0.7 });
        gsap.to(".hero-card-float", { y: -8, duration: 2.4, ease: "sine.inOut", repeat: -1, yoyo: true });
        gsap.to(".hero-img-wrap", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative" aria-roledescription="carousel" aria-label="Featured homes">
      <div className="relative overflow-hidden bg-cream">
        {/* Slideshow images */}
        <div className="hero-img-wrap absolute inset-0 overflow-hidden">
          <div className="absolute inset-y-0 right-0 w-full lg:w-[72%]">
          <AnimatePresence initial={false}>
            <motion.div
              key={s.image}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: reduce ? 1 : 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 0.9, ease }, scale: { duration: 3.6, ease: "linear" } }}
            >
              <Image src={s.image} alt={s.alt} fill priority={index === 0} sizes="72vw" className="hidden object-cover object-[70%_center] lg:block" />
              <Image src={s.mobile} alt={s.alt} fill priority={index === 0} sizes="(max-width: 1024px) 100vw, 1px" className={`object-cover lg:hidden ${s.focus}`} />
            </motion.div>
          </AnimatePresence>
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#f6f8f6_0%,#f6f8f6_30%,rgba(246,248,246,0.82)_46%,rgba(246,248,246,0)_68%)] max-lg:bg-[linear-gradient(180deg,rgba(246,248,246,0.94)_0%,rgba(246,248,246,0.86)_34%,rgba(246,248,246,0.45)_50%,rgba(246,248,246,0)_62%)]" />
        </div>
        {/* preload the other slides */}
        <div className="hidden" aria-hidden>
          {slides.map((sl) => <Image key={sl.image} src={sl.image} alt="" width={16} height={9} sizes="72vw" />)}
          {slides.map((sl) => <Image key={sl.mobile} src={sl.mobile} alt="" width={9} height={16} sizes="100vw" />)}
        </div>

        <div className="relative mx-auto flex min-h-[640px] max-w-[1600px] flex-col justify-center px-6 lg:px-10 pb-36 pt-16 max-lg:min-h-[max(760px,calc(100svh+40px))] max-lg:justify-start max-lg:pt-10 max-lg:pb-28 lg:min-h-[680px]">
          <AnimatePresence mode="wait">
            <motion.div key={index} aria-live="polite">
              <h1 className="max-w-[900px] text-5xl font-semibold leading-[1.1] text-ink max-[400px]:text-4xl max-sm:min-h-[4.9em] sm:text-6xl xl:text-7xl lg:whitespace-nowrap">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: reduce ? 0 : "105%", opacity: reduce ? 0 : 1 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: reduce ? 0 : "-105%", opacity: reduce ? 0 : 1, transition: { duration: 0.3, ease } }}
                    transition={{ duration: 0.5, ease }}
                  >
                    {s.line1}
                  </motion.span>
                </span>
                <span className="block pb-6 sm:pb-8">
                  <TypedHighlight text={s.highlight} reduce={!!reduce} />
                </span>
              </h1>
              <motion.p
                className="mt-4 max-w-[520px] text-lg text-ink/80 sm:text-xl 2xl:text-2xl"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.25 } }}
                transition={{ duration: 0.6, ease, delay: 0.15 }}
              >
                {s.text}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          <div className="hero-fade mt-12 flex flex-wrap items-center gap-5">
            <Link
              href="/properties"
              className="group flex items-center gap-3 rounded-full bg-brand py-4 pl-8 pr-4 text-base font-semibold text-white shadow-xl shadow-brand/25 transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-2xl hover:shadow-brand/30 active:scale-[0.98]"
            >
              Explore Properties
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:bg-white/25"><ArrowRight size={16} weight="bold" /></span>
            </Link>
            <Link
              href="/services#process"
              className="group flex items-center gap-3 rounded-full border border-line bg-white py-4 pl-8 pr-6 text-base font-semibold text-ink shadow-lg shadow-ink/5 transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-brand hover:text-brand active:scale-[0.98]"
            >
              How It Works
              <PlayCircle size={22} className="transition-transform duration-500 ease-out-expo group-hover:scale-110" />
            </Link>
          </div>

          {/* Slide indicators with 3s progress */}
          <div className="hero-fade mt-10 flex items-center gap-3 max-lg:mt-8 max-lg:w-fit max-lg:rounded-full max-lg:bg-white/75 max-lg:px-4 max-lg:py-2.5 max-lg:shadow-lg max-lg:shadow-ink/5 max-lg:backdrop-blur-md" role="tablist" aria-label="Choose slide">
            {slides.map((sl, i) => (
              <button
                key={sl.image}
                role="tab"
                aria-selected={i === index}
                aria-label={`Show ${sl.card.title}`}
                onClick={() => setIndex(i)}
                className={`relative h-1.5 overflow-hidden rounded-full bg-ink/15 transition-[width] duration-500 ease-out-expo ${i === index ? "w-16" : "w-8 hover:bg-ink/30"}`}
              >
                {i === index && (
                  <motion.span
                    key={index}
                    className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-brand"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                  />
                )}
              </button>
            ))}
            <span className="ml-2 text-sm font-semibold tabular-nums text-ink/60">
              0{index + 1} / 0{slides.length}
            </span>
          </div>

          {/* Trust badge, sits under the slide indicators */}
          <div className="hero-fade mt-6 inline-flex w-fit items-center gap-4 rounded-full border border-white/70 bg-white/70 py-2 pl-2 pr-6 shadow-lg shadow-ink/5 backdrop-blur-md">
            <div className="flex -space-x-3">
              {avatars.map((a) => (
                <Image key={a} src={img(a, 96)} alt="" width={44} height={44} className="h-11 w-11 rounded-full border-2 border-white object-cover" />
              ))}
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-brand text-white">
                <Plus size={18} weight="bold" />
              </span>
            </div>
            <div>
              <p className="flex gap-0.5 text-amber-400" aria-label="Rated 4.9 out of 5">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} weight="fill" />)}
              </p>
              <p className="text-sm font-semibold text-ink">Trusted by 10,000+ happy clients</p>
            </div>
          </div>

          {/* Floating featured card, changes with the slide */}
          <div className="hero-card-float absolute bottom-24 right-6 hidden md:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.6, ease }}
                className="flex items-center gap-4 rounded-xl bg-white p-4 pr-6 shadow-[0_20px_50px_rgba(16,24,40,0.15)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white">
                  <HouseLine size={24} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{s.card.title}</p>
                  <p className="text-xs text-muted">{s.card.place}</p>
                  <p className="mt-1 text-base font-bold text-brand">{s.card.price}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="hero-search relative z-10 mx-auto -mt-20 max-w-[1600px] px-6 lg:px-10">
        <SearchBar />
      </div>
    </section>
  );
}

/* Types the highlighted phrase letter by letter with a blinking cursor,
   then draws a double hand drawn underline beneath it */
function TypedHighlight({ text, reduce }: { text: string; reduce: boolean }) {
  const [count, setCount] = useState(reduce ? text.length : 0);
  const done = count >= text.length;

  useEffect(() => {
    if (reduce) return;
    let i = 0;
    let cleanup = () => {};
    const start = setTimeout(() => {
      const id = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) clearInterval(id);
      }, 45);
      cleanup = () => clearInterval(id);
    }, 300);
    return () => { clearTimeout(start); cleanup(); };
  }, [text, reduce]);

  return (
    <span className="relative inline-block text-brand" aria-label={text}>
      <span aria-hidden>{text.slice(0, count)}</span>
      <span aria-hidden className="type-cursor ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] rounded-full bg-brand align-baseline" />
      <svg viewBox="0 0 400 40" preserveAspectRatio="none" className="absolute -bottom-5 left-0 h-6 w-[calc(100%-12px)] sm:-bottom-7 sm:h-8" aria-hidden>
        <motion.path
          d="M4 12 C 110 4, 260 3, 396 10"
          fill="none"
          stroke="#1b7a47"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: done ? 1 : 0 }}
          transition={{ duration: 0.5, ease }}
        />
        <motion.path
          d="M40 28 C 140 22, 250 22, 330 27"
          fill="none"
          stroke="#f5b82e"
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: done ? 1 : 0 }}
          transition={{ duration: 0.45, ease, delay: done ? 0.25 : 0 }}
        />
      </svg>
    </span>
  );
}
