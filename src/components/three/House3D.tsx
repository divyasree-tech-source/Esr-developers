"use client";

import dynamic from "next/dynamic";

const HouseScene = dynamic(() => import("./HouseScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-2/3 w-2/3 animate-pulse rounded-3xl bg-brand-soft" />
    </div>
  ),
});

export function House3D({ interactive = true }: { interactive?: boolean }) {
  return <HouseScene interactive={interactive} />;
}
