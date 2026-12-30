"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { User } from "@phosphor-icons/react";
import { SavedMenu } from "./SavedMenu";
import { Logo } from "./Logo";
import { navLinks } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = document.getElementById("nav-sentinel");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <div id="nav-sentinel" className="absolute top-0 h-2 w-full" aria-hidden />
      <header
        className={`sticky top-0 z-50 w-full transition-[background-color,box-shadow] duration-300 ease-out-expo ${
          scrolled ? "bg-white/85 shadow-[0_8px_30px_rgba(16,24,40,0.06)] backdrop-blur-xl" : "bg-white"
        }`}
      >
        <nav className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 lg:px-10" aria-label="Main">
          <Logo />

          <ul className="hidden items-center gap-6 whitespace-nowrap lg:flex xl:gap-10">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`relative block py-2 text-sm font-semibold transition-colors duration-300 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand rounded ${
                    isActive(l.href) ? "text-brand" : "text-ink"
                  }`}
                >
                  {l.label}
                  {isActive(l.href) && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-brand"
                      transition={{ duration: 0.5, ease }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 xl:gap-4">
            <SavedMenu />
            <Link href="/contact" aria-label="Account" className="hidden rounded-full p-2 text-ink transition-colors duration-300 hover:bg-brand-soft hover:text-brand sm:block">
              <User size={24} />
            </Link>
            <Link
              href="/contact"
              className="hidden whitespace-nowrap rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/25 active:scale-[0.98] md:block"
            >
              List Your Property
            </Link>

            <button
              onClick={() => setOpen((o) => !o)}
              className="relative z-[60] flex h-11 w-11 items-center justify-center rounded-lg border border-line lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span className="relative block h-4 w-5">
                <span className={`absolute left-0 block h-0.5 w-5 rounded bg-ink transition-transform duration-500 ease-out-expo ${open ? "top-[7px] rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-[7px] block h-0.5 w-5 rounded bg-ink transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 block h-0.5 w-5 rounded bg-ink transition-transform duration-500 ease-out-expo ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="fixed inset-0 z-[55] flex flex-col bg-white/95 px-6 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease, delay: Math.min(i * 0.06, 0.4) }}
                >
                  <Link
                    href={l.href}
                    className={`block rounded-xl px-4 py-3 text-3xl font-semibold ${isActive(l.href) ? "bg-brand-soft text-brand" : "text-ink"}`}
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link href="/contact" className="mt-8 rounded-lg bg-brand px-4 py-3 text-center font-semibold text-white">
              List Your Property
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
