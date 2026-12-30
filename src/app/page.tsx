import { Hero } from "@/components/home/Hero";
import { PropertyTypes, Testimonials, WhyChoose } from "@/components/home/Sections";
import { FeaturedCarousel } from "@/components/home/FeaturedCarousel";
import { PopularLocations } from "@/components/home/PopularLocations";
import { Showcase3D } from "@/components/home/Showcase3D";

export default function Home() {
  return (
    <>
      <Hero />
      <PropertyTypes />
      <FeaturedCarousel />
      <PopularLocations />
      <WhyChoose />
      <Testimonials />
      <Showcase3D />
    </>
  );
}
