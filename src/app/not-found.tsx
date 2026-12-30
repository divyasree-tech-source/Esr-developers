import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-24 text-center">
      <LogoMark className="h-16 w-16" />
      <p className="mt-6 text-sm font-semibold text-brand">404</p>
      <h1 className="mt-2 text-4xl font-bold text-ink">This address is off the map</h1>
      <p className="mt-4 text-base text-muted">The page you are looking for has moved or never existed. Let us take you back home.</p>
      <div className="mt-8 flex gap-4">
        <Link href="/" className="rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark">Back to home</Link>
        <Link href="/properties" className="rounded-lg border border-line px-6 py-3 text-sm font-semibold text-ink hover:border-brand hover:text-brand">Browse properties</Link>
      </div>
    </section>
  );
}
