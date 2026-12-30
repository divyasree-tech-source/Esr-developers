import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Newsletter } from "@/components/Newsletter";
import { MobileTabBar } from "@/components/MobileTabBar";

const display = Playfair_Display({ variable: "--font-display", subsets: ["latin"], weight: ["500", "600", "700"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: { default: "ESR Developers | Find your dream home", template: "%s | ESR Developers" },
  description:
    "Explore verified homes, villas, condos and land from ESR Developers. Search by location, price and size and book a viewing with an expert agent.",
  openGraph: {
    title: "ESR Developers | Find your dream home",
    description: "Explore verified properties and find a place you will love to call home.",
    images: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"],
    type: "website",
  },
};

// viewportFit cover lets the bottom tab bar sit above the iPhone home indicator
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${display.variable}`}>
      <body className="relative pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a href="#main" className="sr-only z-[100] rounded-lg bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <div className="mt-16">
          <Newsletter />
        </div>
        <Footer />
        <MobileTabBar />
      </body>
    </html>
  );
}
