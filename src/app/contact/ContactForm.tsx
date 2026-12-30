"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowSquareOut, CheckCircle, WhatsappLogo, X } from "@phosphor-icons/react";
import { brand } from "@/lib/data";

type Field = "name" | "email" | "phone" | "message";
type Errors = Partial<Record<Field, string>>;
type Form = { name: string; email: string; phone: string; interest: string; message: string };

const DRAFT_KEY = "esr-contact-draft";
const EMPTY: Form = { name: "", email: "", phone: "", interest: "Buying", message: "" };
const ease = [0.22, 1, 0.36, 1] as const;

/* The enquiry exactly as the visitor typed it, laid out for WhatsApp */
const toWhatsApp = (f: Form) =>
  [
    "Hello ESR Developers,",
    "New enquiry from the website:",
    "",
    `*Name:* ${f.name.trim()}`,
    `*Email:* ${f.email.trim()}`,
    `*Phone:* ${f.phone.trim()}`,
    `*Interested in:* ${f.interest}`,
    "",
    `*Message:* ${f.message.trim()}`,
  ].join("\n");

const waLink = (f: Form) => `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(toWhatsApp(f))}`;

export function ContactForm() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [popup, setPopup] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // keep whatever the visitor typed, even after a refresh or a trip to WhatsApp and back
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null");
      if (saved && typeof saved === "object") setForm({ ...EMPTY, ...saved });
    } catch { /* ignore a broken draft */ }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(form)); } catch { /* storage blocked */ }
  }, [form, loaded]);

  useEffect(() => {
    if (!popup) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPopup(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [popup]);

  const set = (k: keyof Form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Errors = {};
    if (!form.name.trim()) er.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) er.email = "Enter a valid email, like name@example.com.";
    if (!/^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/.test(form.phone.trim())) er.phone = "Enter a 10 digit mobile number, like 98765 43210.";
    if (form.message.trim().length < 5) er.message = "Tell us a little more, at least 5 characters.";
    setErrors(er);
    if (Object.keys(er).length) {
      document.getElementById(`c-${Object.keys(er)[0] === "message" ? "msg" : Object.keys(er)[0]}`)?.focus();
      return;
    }
    // open WhatsApp straight from the click so mobile browsers allow it; the form keeps its values
    window.open(waLink(form), "_blank", "noopener,noreferrer");
    setPopup(true);
  };

  const input = "mt-2 w-full rounded-lg border bg-white px-4 py-3 text-base text-ink outline-none transition-colors duration-300 placeholder:text-muted focus:border-brand sm:text-sm";
  const border = (k: Field) => (errors[k] ? "border-red-400" : "border-line hover:border-brand/50");

  return (
    <>
      <form onSubmit={submit} noValidate className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-semibold text-ink">Send us a message</h2>
        <p className="mt-1 text-sm text-muted">Your details go straight to our team on WhatsApp.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="c-name" className="text-sm font-medium text-ink">Full name *</label>
            <input id="c-name" autoComplete="name" value={form.name} onChange={set("name")} placeholder="Ravi Kumar" aria-invalid={!!errors.name} className={`${input} ${border("name")}`} />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="c-email" className="text-sm font-medium text-ink">Email *</label>
            <input id="c-email" type="email" inputMode="email" autoComplete="email" value={form.email} onChange={set("email")} placeholder="ravi@example.com" aria-invalid={!!errors.email} className={`${input} ${border("email")}`} />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="c-phone" className="text-sm font-medium text-ink">Phone *</label>
            <input id="c-phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="98765 43210" aria-invalid={!!errors.phone} className={`${input} ${border("phone")}`} />
            {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="c-interest" className="text-sm font-medium text-ink">I am interested in</label>
            <select id="c-interest" value={form.interest} onChange={set("interest")} className={`${input} border-line hover:border-brand/50`}>
              {["Buying", "Renting", "Selling", "Listing my property", "Booking a viewing", "Something else"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="c-msg" className="text-sm font-medium text-ink">Message *</label>
            <textarea id="c-msg" rows={5} value={form.message} onChange={set("message")} placeholder="Tell us about the home you are looking for, or the property you want to list." aria-invalid={!!errors.message} className={`${input} ${border("message")} resize-none`} />
            {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
          </div>
        </div>
        <button className="group mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-sm font-semibold text-forest transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:brightness-105 hover:shadow-lg hover:shadow-[#25D366]/30 active:scale-[0.98] sm:w-auto">
          <WhatsappLogo size={20} weight="fill" />
          Send on WhatsApp
        </button>
      </form>

      <AnimatePresence>
        {popup && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            onClick={() => setPopup(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="wa-title"
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.45, ease }}
              className="relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:p-8"
            >
              <button onClick={() => setPopup(false)} aria-label="Close" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-cream text-ink transition-colors hover:bg-line">
                <X size={16} weight="bold" />
              </button>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#128C7E]">
                <CheckCircle size={32} weight="fill" />
              </div>
              <h2 id="wa-title" className="mt-4 text-2xl font-semibold text-ink">Your details are ready on WhatsApp</h2>
              <p className="mt-2 text-sm text-muted">
                WhatsApp opened with your enquiry for +{brand.whatsapp.slice(0, 2)} {brand.whatsapp.slice(2, 7)} {brand.whatsapp.slice(7)}. Tap send in WhatsApp and an agent will reply shortly.
              </p>

              <dl className="mt-5 space-y-2 rounded-2xl bg-cream p-4 text-sm">
                {([
                  ["Name", form.name],
                  ["Email", form.email],
                  ["Phone", form.phone],
                  ["Interested in", form.interest],
                  ["Message", form.message],
                ] as const).map(([k, v]) => (
                  <div key={k} className="flex gap-3">
                    <dt className="w-24 shrink-0 text-muted">{k}</dt>
                    <dd className="min-w-0 break-words font-medium text-ink">{v}</dd>
                  </div>
                ))}
              </dl>

              <a
                href={waLink(form)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-forest transition-all duration-300 ease-out-expo hover:brightness-105 active:scale-[0.98]"
              >
                <WhatsappLogo size={20} weight="fill" /> Open WhatsApp again <ArrowSquareOut size={16} />
              </a>
              <button onClick={() => setPopup(false)} className="mt-3 w-full rounded-xl border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand">
                Back to the form
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
