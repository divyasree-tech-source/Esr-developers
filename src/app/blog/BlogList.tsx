"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Clock, X } from "@phosphor-icons/react";
import { blogPosts, img } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

const ease = [0.22, 1, 0.36, 1] as const;
type Post = (typeof blogPosts)[number];

export function BlogList() {
  const cats = ["All", ...Array.from(new Set(blogPosts.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const [reading, setReading] = useState<Post | null>(null);
  const [featured, ...rest] = blogPosts;
  const list = cat === "All" ? rest : blogPosts.filter((p) => p.category === cat);

  return (
    <section className="mx-auto max-w-[1600px] px-6 lg:px-10 py-16">
      {cat === "All" && (
        <Reveal>
          <article className="group relative grid overflow-hidden rounded-2xl border border-line bg-white lg:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
              <Image src={img(featured.image, 1100)} alt="" fill sizes="(max-width:1024px) 100vw, 620px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <p className="flex items-center gap-3 text-xs text-muted">
                <span className="rounded-full bg-brand-soft px-3 py-1 font-semibold text-brand">Featured · {featured.category}</span>
                {featured.date}
              </p>
              <h2 className="mt-4 text-2xl font-bold leading-tight text-ink sm:text-3xl">
                <button onClick={() => setReading(featured)} className="text-left after:absolute after:inset-0">{featured.title}</button>
              </h2>
              <p className="mt-4 text-base text-muted">{featured.excerpt}</p>
              <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand">
                Read article <ArrowUpRight size={16} weight="bold" className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </p>
            </div>
          </article>
        </Reveal>
      )}

      <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Categories">
        {cats.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${cat === c ? "text-white" : "border border-line text-ink hover:border-brand hover:text-brand"}`}
          >
            {cat === c && <motion.span layoutId="blog-cat" className="absolute inset-0 rounded-full bg-brand" transition={{ duration: 0.5, ease }} />}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li key={p.slug} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.5, ease }}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(16,24,40,0.10)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={img(p.image, 700)} alt="" fill sizes="(max-width:640px) 100vw, 400px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110" />
                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand">{p.category}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-2 text-xs text-muted">{p.date} · <Clock size={14} /> {p.read}</p>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-ink group-hover:text-brand">
                    <button onClick={() => setReading(p)} className="text-left after:absolute after:inset-0">{p.title}</button>
                  </h3>
                  <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
                </div>
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {reading && (
          <motion.div className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/60 backdrop-blur-sm sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setReading(null)}>
            <motion.article
              role="dialog"
              aria-modal="true"
              aria-label={reading.title}
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-t-2xl bg-white sm:rounded-2xl"
            >
              <div className="relative aspect-[16/8]">
                <Image src={img(reading.image, 1100)} alt="" fill sizes="700px" className="object-cover" />
                <button onClick={() => setReading(null)} aria-label="Close article" className="absolute right-4 top-4 rounded-full bg-white p-2 shadow"><X size={18} /></button>
              </div>
              <div className="p-8">
                <p className="text-xs text-muted">{reading.category} · {reading.date} · {reading.read}</p>
                <h2 className="mt-3 text-2xl font-bold text-ink">{reading.title}</h2>
                <p className="mt-4 text-base text-muted">{reading.excerpt}</p>
                <p className="mt-4 text-base text-muted">
                  Our agents see the same questions every week, so we wrote down the answers. Start with your budget and timeline, then speak to an ESR agent who can match the advice to the homes you are looking at right now.
                </p>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
