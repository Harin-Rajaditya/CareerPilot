import React from "react";
import { HeroSection } from "@/components/homepage/HeroSection";
import { ProductValueSection } from "@/components/homepage/ProductValueSection";
import { RoadmapPreviewSection } from "@/components/homepage/RoadmapPreviewSection";
import { ReadinessPreviewSection } from "@/components/homepage/ReadinessPreviewSection";
import { FinalCtaSection } from "@/components/homepage/FinalCtaSection";

export default function HomePage(): React.JSX.Element {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <ProductValueSection />
      <RoadmapPreviewSection />
      <ReadinessPreviewSection />
      <FinalCtaSection />
    </div>
  );
}
