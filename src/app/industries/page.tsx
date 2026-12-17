import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { industries } from "@/data/industries";
import { getCategoryBySlug } from "@/data/categories";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { ConversionSplitSection } from "@/components/home/ConversionSplitSection";

export const metadata = buildPageMetadata({
  title: "Industries We Serve",
  description:
    "Mayank Enterprise supplies industrial hardware, tooling, welding consumables, and PPE across Manufacturing, Construction, Engineering, Chemical & Pharma, Textiles, and Infrastructure.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries We Serve"
        title="Supporting Core Industrial & Infrastructure Sectors"
        description="From high-throughput manufacturing plants and chemical units in GIDC Vapi to civil construction and engineering workshops, our supply catalogue aligns with real sector demands."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
      />

      <section className="blueprint-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {industries.map((sector, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                id={sector.id}
                key={sector.id}
                className="scroll-mt-28 border border-[#11112D]/15 bg-white"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  <div
                    className={`relative min-h-[260px] border-b border-[#11112D]/12 bg-[#11112D] lg:col-span-5 lg:border-b-0 ${
                      reverse
                        ? "lg:order-2 lg:border-l lg:border-[#11112D]/12"
                        : "lg:border-r lg:border-[#11112D]/12"
                    }`}
                  >
                    <Image
                      src={sector.image}
                      alt={sector.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 border border-[#11112D]/20 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#11112D]">
                      SECTOR {sector.indexCode}
                    </div>
                  </div>

                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 ${
                      reverse ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#6B287F]">
                        {sector.indexCode} / {sector.tagline}
                      </p>
                      <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#11112D] sm:text-3xl">
                        {sector.name}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-[#4A4A68]">
                        {sector.description}
                      </p>

                      <div className="mt-6 border-t border-[#11112D]/10 pt-5">
                        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#11112D]">
                          Typical Supply Focus
                        </h3>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {sector.typicalSupplyFocus.map((focus) => (
                            <li
                              key={focus}
                              className="flex items-start gap-2 text-sm text-[#4A4A68]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#6B287F]"
                                aria-hidden="true"
                              />
                              <span>{focus}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5">
                        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#11112D]">
                          Relevant Verticals
                        </h3>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {sector.relevantCategories.map((slug) => {
                            const cat = getCategoryBySlug(slug);
                            if (!cat) return null;
                            return (
                              <Link
                                key={slug}
                                href={`/products/${slug}`}
                                className="inline-flex min-h-[34px] items-center rounded-[2px] border border-[#11112D]/15 bg-[#F7F5FA] px-3 py-1 font-mono text-[11px] font-semibold text-[#11112D] transition-colors hover:border-[#42115D] hover:text-[#42115D]"
                              >
                                {cat.name}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3 border-t border-[#11112D]/10 pt-5">
                      <Link
                        href="/contact#enquiry-form"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-[2px] bg-[#42115D] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#6B287F]"
                      >
                        <span>Request Sector Quote</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <WhatsAppButton
                        categoryName={`${sector.name} Supply`}
                        label="WhatsApp Enquiry"
                        variant="outline"
                        size="md"
                        className="rounded-[2px]"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ConversionSplitSection />
    </>
  );
}
