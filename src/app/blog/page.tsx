import type { Metadata } from "next";
import { PageHero } from "@/components/Motion";
import { BlogList } from "./BlogList";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides and market insight on buying, selling and renting homes from the ESR Developers team.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Guides and insight from our agents"
        text="Practical advice on buying, selling, renting and making a house feel like home."
        image="photo-1493809842364-78817add7ffb"
      />
      <BlogList />
    </>
  );
}
