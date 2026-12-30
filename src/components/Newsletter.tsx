"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { CheckCircle } from "@phosphor-icons/react";
import { img } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setState("error");
    setState("done");
  };

  return (
    <section className="mx-auto max-w-[1600px] px-6 lg:px-10">
      <Reveal>
        <div className="grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-2xl bg-forest-2 md:grid-cols-[260px_minmax(0,1fr)]">
          <div className="relative hidden h-full min-h-[112px] md:block">
            <Image src={img("photo-1586023492125-27b2c045efd7", 600)} alt="Bright living room with a cream sofa" fill sizes="260px" className="object-cover" />
          </div>
          <div className="flex min-w-0 flex-col gap-6 px-5 py-6 sm:px-6 md:flex-row md:items-center md:justify-between md:px-6">
            <div className="max-w-md">
              <h2 className="text-xl font-semibold text-white">Get Exclusive Property Updates</h2>
              <p className="mt-2 text-sm text-white/75">
                Subscribe to our newsletter and be the first to know about new listings and special offers.
              </p>
            </div>
            {state === "done" ? (
              <p className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-3 text-sm font-medium text-white" role="status">
                <CheckCircle size={20} weight="fill" className="text-emerald-300" />
                You are subscribed. New listings will arrive at {email}.
              </p>
            ) : (
              <form onSubmit={submit} noValidate className="w-full md:max-w-md">
                <div className="flex rounded-lg bg-white p-1">
                  <label htmlFor="nl-email" className="sr-only">Email address</label>
                  <input
                    id="nl-email"
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setState("idle"); }}
                    placeholder="Enter your email address"
                    aria-invalid={state === "error"}
                    className="w-0 min-w-0 flex-1 rounded-md px-3 text-base text-ink outline-none placeholder:text-muted sm:text-sm"
                  />
                  <button className="shrink-0 rounded-md bg-brand px-4 py-3 text-sm sm:px-6 font-semibold text-white transition-colors duration-300 hover:bg-brand-dark active:scale-[0.98]">
                    Subscribe
                  </button>
                </div>
                {state === "error" && (
                  <p className="mt-2 text-xs font-medium text-red-300">Enter a valid email address, like name@example.com.</p>
                )}
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
