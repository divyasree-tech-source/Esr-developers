"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Article, Buildings, ChatCircleDots, Handshake, House, UsersThree, type Icon } from "@phosphor-icons/react";

const ease = [0.22, 1, 0.36, 1] as const;

const tabs: { label: string; href: string; Icon: Icon }[] = [
  { label: "Home", href: "/", Icon: House },
  { label: "Properties", href: "/properties", Icon: Buildings },
  { label: "About", href: "/about", Icon: UsersThree },
  { label: "Services", href: "/services", Icon: Handshake },
  { label: "Blog", href: "/blog", Icon: Article },
  { label: "Contact", href: "/contact", Icon: ChatCircleDots },
];

/* Phones and tablets: an app style tab bar fixed to the bottom of the screen,
   with every page one thumb tap away. Hidden on laptops, where the top menu shows. */
export function MobileTabBar() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav
      aria-label="Pages"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/90 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(16,24,40,0.08)] backdrop-blur-xl lg:hidden"
    >
      <ul className="mx-auto grid max-w-xl grid-cols-6 px-1">
        {tabs.map(({ label, href, Icon }) => {
          const on = isActive(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={on ? "page" : undefined}
                className={`group relative flex h-16 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-semibold leading-none tracking-tight transition-colors duration-300 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand ${
                  on ? "text-brand" : "text-muted hover:text-ink"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-x-1.5 top-1.5 bottom-1.5 rounded-xl bg-brand-soft"
                    transition={{ duration: 0.5, ease }}
                  />
                )}
                <Icon size={22} weight={on ? "fill" : "regular"} className="relative transition-transform duration-300 ease-out-expo group-active:scale-90" />
                <span className="relative">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
