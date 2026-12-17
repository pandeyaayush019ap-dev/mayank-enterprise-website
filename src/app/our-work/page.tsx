import { galleryItems } from "@/data/gallery";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { WorkGalleryClient } from "@/components/work/WorkGalleryClient";
import { ConversionSplitSection } from "@/components/home/ConversionSplitSection";

export const metadata = buildPageMetadata({
  title: "Our Work",
  description:
    "View Mayank Enterprise's supplied corporate identity poster alongside representative warehouse, hardware, welding, machinery, and industrial safety environments.",
  path: "/our-work",
});

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work & Environments"
        title="Operational Environments & Supply Readiness"
        description="Inspect our supplied company reference profile and illustrative operational visuals across warehousing, industrial hardware, fabrication, cutting machinery, and safety accessories."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
      />

      <section className="blueprint-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WorkGalleryClient items={galleryItems} />
        </div>
      </section>

      <ConversionSplitSection />
    </>
  );
}
