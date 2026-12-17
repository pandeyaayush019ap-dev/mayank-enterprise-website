import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

const TRUST_STRIP = [
  {
    code: "01",
    title: "Premium Quality",
    detail: "Sourced from trusted manufacturers",
  },
  {
    code: "02",
    title: "Ready Stock",
    detail: "Inventory staged for immediate dispatch",
  },
  {
    code: "03",
    title: "Bulk Fulfillment",
    detail: "On-time GIDC-wide plant delivery",
  },
  {
    code: "04",
    title: "GST Invoicing",
    detail: "Transparent B2B tax compliance",
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#11112D] text-white">
      <div
        className="industrial-grid-dark absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#42115D]/35 to-transparent"
        aria-hidden="true"
      />

      {/* Corner architectural L-brackets (Steelcraft cue) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-5 left-5 hidden h-5 w-5 border-t border-l border-white/25 lg:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-5 bottom-24 hidden h-5 w-5 border-r border-b border-[#8A55A5]/60 lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Top micro-meta row */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-2 w-2 bg-[#8A55A5]" aria-hidden="true" />
            <span>{siteConfig.tagline}</span>
          </span>
          <span className="inline-flex items-center gap-2 text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-[#C59CE0]" aria-hidden="true" />
            <span>DN Complex, GIDC Vapi · 398191</span>
          </span>
        </div>

        {/* Asymmetric 2-column split (Voltline + Steelcraft precision) */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#D7C4E6]">
              <span className="inline-block h-2 w-2 bg-[#8A55A5]" aria-hidden="true" />
              <span>Industrial &amp; Hardware Product Experts</span>
            </p>

            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Industrial Solutions.{" "}
              <span className="relative inline-block text-[#E5D3F2]">
                Reliable Supply.
                <span
                  aria-hidden="true"
                  className="absolute right-0 -bottom-1.5 left-0 h-1 bg-[#8A55A5]"
                />
              </span>{" "}
              Stronger Businesses.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {siteConfig.heroSupportingCopy}
            </p>

            <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-[#C59CE0]">
              &ldquo;{siteConfig.positioningStatement}&rdquo;
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact#enquiry-form"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] bg-[#6B287F] px-6 py-3 text-sm font-bold tracking-wide text-white shadow-sm transition-colors hover:bg-[#8A55A5]"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/products"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] border border-white/25 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/[0.08]"
              >
                <span>Explore Catalogue</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Link>

              <WhatsAppButton
                label="WhatsApp Enquiry"
                variant="primary"
                size="lg"
                className="rounded-[2px]"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
              <span>
                Direct Desk:{" "}
                <a
                  href={siteConfig.contacts[0].phoneHref}
                  className="font-mono font-semibold text-white underline-offset-4 hover:underline"
                >
                  {siteConfig.contacts[0].phoneDisplay}
                </a>
              </span>
              <span className="text-slate-500" aria-hidden="true">
                |
              </span>
              <span>
                Operations:{" "}
                <a
                  href={siteConfig.contacts[1].phoneHref}
                  className="font-mono font-semibold text-white underline-offset-4 hover:underline"
                >
                  {siteConfig.contacts[1].phoneDisplay}
                </a>
              </span>
            </div>
          </div>

          {/* Right Framed Industrial Photograph */}
          <div className="lg:col-span-5">
            <div className="relative border border-white/15 bg-[#18183D] p-2.5 shadow-2xl">
              {/* Overlapping stamped spec tag (Voltline cue) */}
              <div className="absolute -top-3.5 left-4 z-10 border border-[#8A55A5] bg-[#11112D] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5D3F2]">
                Nº 01 · READY STOCK
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0C0C22]">
                <Image
                  src="/images/gallery/warehouse-operations.jpg"
                  alt="Organized industrial hardware and supply warehouse racking"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#11112D]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                {/* Bottom-right L-bracket inside photo */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-[#8A55A5]"
                />
              </div>

              <div className="flex items-center justify-between gap-2 pt-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />
                  <span>END-TO-END INDUSTRIAL SUPPLY</span>
                </span>
                <span className="text-slate-400">VAPI · GIDC</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Border-divided bottom trust strip */}
      <div className="relative border-t border-white/12 bg-[#0C0C22]">
        <div className="mx-auto grid max-w-7xl divide-y divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {TRUST_STRIP.map((item) => (
            <div key={item.code} className="px-4 py-4 sm:px-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C59CE0]">
                <span>{item.code}</span>
                <span>/</span>
                <span className="font-semibold text-white">{item.title}</span>
              </div>
              <p className="mt-1 text-xs text-slate-300">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
