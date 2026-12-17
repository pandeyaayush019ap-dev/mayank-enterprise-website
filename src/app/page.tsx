import { buildPageMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/home/HeroSection";
import { VerticalsAccordionSection } from "@/components/home/VerticalsAccordionSection";
import { IndustriesTabSection } from "@/components/home/IndustriesTabSection";
import { SupplyMatrixSection } from "@/components/home/SupplyMatrixSection";
import { WorkShowcaseSection } from "@/components/home/WorkShowcaseSection";
import { ConversionSplitSection } from "@/components/home/ConversionSplitSection";

export const metadata = buildPageMetadata({
  title: "Industrial & Hardware Products Supplier",
  description:
    "Mayank Enterprise supplies, supports and delivers industrial hardware, welding consumables, machinery, cutting tools, safety accessories, abrasives, fasteners, and power tools in Vapi GIDC, Gujarat.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VerticalsAccordionSection />
      <IndustriesTabSection />
      <SupplyMatrixSection />
      <WorkShowcaseSection />
      <ConversionSplitSection />
    </>
  );
}
