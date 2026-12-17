import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Compass,
  PackageCheck,
  ShieldCheck,
  Target,
  Truck,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { ConversionSplitSection } from "@/components/home/ConversionSplitSection";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Mayank Enterprise—our mission, vision, quality commitment, and end-to-end industrial hardware supply capabilities in GIDC Vapi, Gujarat.",
  path: "/about",
});

const BUSINESS_VALUES = [
  {
    code: "01",
    title: "Dependable Sourcing",
    description:
      "Every product line is sourced from trusted manufacturers so plant teams receive consistent, industrial-grade reliability.",
    icon: Award,
  },
  {
    code: "02",
    title: "Ready-Stock Discipline",
    description:
      "Maintaining ready inventory for essential consumables, hardware, and PPE helps minimize costly operational downtime.",
    icon: PackageCheck,
  },
  {
    code: "03",
    title: "Transparent GST Compliance",
    description:
      "Clear quotations, accurate documentation, and transparent GST invoicing designed for B2B procurement workflows.",
    icon: ShieldCheck,
  },
  {
    code: "04",
    title: "Responsive Delivery",
    description:
      "Focused dispatch coordination supporting factories and contractors across GIDC Vapi and wider industrial corridors.",
    icon: Truck,
  },
];

const SUPPLY_CAPABILITIES = [
  "Multi-category industrial procurement across seven core hardware & tooling verticals",
  "Contract supply and scheduled MRO replenishment for active manufacturing plants",
  "Bulk order fulfillment for engineering projects, turnarounds, and infrastructure contractors",
  "Direct technical and quotation support via phone, email, and WhatsApp",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Mayank Enterprise"
        title="We Don't Just Supply, We Empower Industries."
        description="Mayank Enterprise is an industrial and hardware products supplier in GIDC Vapi, Gujarat—built to support factories, manufacturers, engineering units, and contractors with reliable supply."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Company Overview */}
      <section className="blueprint-canvas border-b border-[#11112D]/12 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#6B287F]">
                01 / Company Profile
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#11112D] sm:text-4xl">
                End-to-End Industrial &amp; Hardware Supply Partner
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4A68]">
                {siteConfig.summaryQuote} Industrial procurement demands more
                than catalog listings—it requires consistent quality sourcing,
                ready stock for urgent plant replacements, and clear B2B
                billing.
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#4A4A68]">
                Operating from {siteConfig.address.city},{" "}
                {siteConfig.address.state}, Mayank Enterprise serves industrial
                and contractor buyers through structured quotation and prompt
                order fulfillment.
              </p>

              <dl className="mt-6 divide-y divide-[#11112D]/15 border-y border-[#11112D]/15 bg-white px-5 text-sm">
                <div className="grid gap-2 py-3.5 sm:grid-cols-12">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#6B287F] sm:col-span-4">
                    Location
                  </dt>
                  <dd className="font-medium text-[#11112D] sm:col-span-8">
                    {siteConfig.address.full}
                  </dd>
                </div>
                <div className="grid gap-2 py-3.5 sm:grid-cols-12">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#6B287F] sm:col-span-4">
                    GSTIN
                  </dt>
                  <dd className="font-mono font-semibold text-[#11112D] sm:col-span-8">
                    {siteConfig.gstNumber}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-[#11112D]/15 bg-white p-2.5 shadow-sm">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#11112D]">
                  <Image
                    src="/images/gallery/warehouse-operations.jpg"
                    alt="Industrial warehouse racking prepared for B2B supply dispatch"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between pt-2.5 font-mono text-[11px] uppercase tracking-wider text-[#4A4A68]">
                  <span>● GIDC VAPI INDUSTRIAL SUPPLY</span>
                  <span className="text-[#42115D]">READY STOCK</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-b border-[#11112D]/12 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="border border-[#11112D]/15 bg-[#F7F5FA] p-8">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] bg-[#42115D] text-white">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-semibold text-[#6B287F]">
                  02 / MISSION
                </span>
              </div>
              <h2 className="mt-5 font-heading text-2xl font-bold text-[#11112D]">
                Our Mission
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A4A68]">
                To deliver reliable, industrial-grade hardware, machinery,
                welding consumables, and safety solutions with ready stock,
                transparent GST invoicing, and responsive customer support that
                keeps client operations moving efficiently.
              </p>
            </article>

            <article className="border border-[#11112D]/15 bg-[#F7F5FA] p-8">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] bg-[#11112D] text-[#D7C4E6]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-semibold text-[#6B287F]">
                  03 / VISION
                </span>
              </div>
              <h2 className="mt-5 font-heading text-2xl font-bold text-[#11112D]">
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A4A68]">
                To be a trusted long-term industrial supply partner for
                manufacturing units, engineering enterprises, and infrastructure
                contractors—powering businesses with innovation, integrity, and
                dependable execution.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Values & Supply Capabilities */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#11112D]/12 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#6B287F]">
                04 / Business Values &amp; Quality Commitment
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#11112D]">
                Built Around B2B Accountability
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[2px] border border-[#11112D]/20 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#11112D] hover:border-[#42115D]"
            >
              <span>Browse Catalogue</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="border border-[#11112D]/15 bg-[#F7F5FA] p-6"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-5 w-5 text-[#42115D]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-semibold text-[#6B287F]">
                      {val.code}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#11112D]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4A68]">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 border border-[#11112D]/15 bg-[#ECE9F3] p-6 sm:p-8">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#42115D]">
              Core Supply Capabilities
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {SUPPLY_CAPABILITIES.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#11112D]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#6B287F]"
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ConversionSplitSection />
    </>
  );
}
