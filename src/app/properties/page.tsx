import type { Metadata } from "next";
import { PageHero } from "@/components/Motion";
import { PropertiesBrowser } from "./PropertiesBrowser";

export const metadata: Metadata = {
  title: "Properties",
  description: "Browse verified houses, apartments, villas, condos, townhouses and land for sale and rent.",
};

export default function PropertiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Properties"
        title="Find a place you will love to call home"
        text="Filter verified listings by type, price and size. Open any home for the details and book a viewing in one step."
        image="photo-1613490493576-7fde63acd811"
      />
      <PropertiesBrowser />
    </>
  );
}
