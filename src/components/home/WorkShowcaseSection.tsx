import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { galleryItems } from "@/data/gallery";
import { WorkGalleryClient } from "@/components/work/WorkGalleryClient";

export function WorkShowcaseSection() {
  const featuredItems = galleryItems.slice(0, 4);

  return (
    <section className="blueprint-canvas border-b border-[#11112D]/12 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#6B287F]">
              04 / Our Work &amp; Environments
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#11112D] sm:text-4xl">
              Operational Readiness in Practice.
            </h2>
          </div>
          <div
            className="hidden h-px flex-1 bg-[#11112D]/15 lg:mx-8 lg:block"
            aria-hidden="true"
          />
          <Link
            href="/our-work"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[2px] bg-[#11112D] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#42115D]"
          >
            <span>Open Full Gallery</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <WorkGalleryClient items={featuredItems} compact />
      </div>
    </section>
  );
}
