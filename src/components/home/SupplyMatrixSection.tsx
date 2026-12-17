import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { productCategories } from "@/data/categories";

const QUALITY_MONOLITHS = [
  {
    code: "01",
    title: "Premium Quality",
    subtitle: "TRUSTED MANUFACTURERS",
    description:
      "Products sourced from established industrial manufacturers for demanding production and site duties.",
  },
  {
    code: "02",
    title: "Ready Stock",
    subtitle: "IMMEDIATE DISPATCH",
    description:
      "Maintained core inventory enabling rapid fulfillment for urgent maintenance and replacement needs.",
  },
  {
    code: "03",
    title: "GIDC-Wide Delivery",
    subtitle: "BULK & CONTRACT ORDERS",
    description:
      "Dependable bulk order coordination and on-time delivery supporting GIDC Vapi and wider plants.",
  },
  {
    code: "04",
    title: "GST Invoicing",
    subtitle: "COMPLIANT B2B BILLING",
    description:
      "Transparent GST-compliant quotations, invoices, and procurement documentation on every supply.",
  },
];

export function SupplyMatrixSection() {
  return (
    <section className="relative overflow-hidden bg-[#11112D] py-16 text-white sm:py-20 lg:py-24">
      <div
        className="industrial-grid-dark absolute inset-0 opacity-45"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C59CE0]">
              03 / Why Choose Mayank Enterprise
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Procurement Standards Without Shortcuts.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            Built for factory procurement managers, plant engineers, and
            contractors who need consolidated, accountable supply.
          </p>
        </div>

        {/* Steelcraft diagonal-pinstripe monolith cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {QUALITY_MONOLITHS.map((card) => (
            <div
              key={card.code}
              className="diagonal-stripes-dark relative flex flex-col justify-between border border-white/15 bg-[#17173B] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <ShieldCheck
                    className="h-5 w-5 text-[#C59CE0]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-semibold text-slate-400">
                    {card.code}
                  </span>
                </div>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C59CE0]">
                  {card.subtitle}
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold text-white">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {card.description}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 bottom-2.5 h-3 w-3 border-r border-b border-[#8A55A5]"
              />
            </div>
          ))}
        </div>

        {/* Steelcraft-style 3-column border-divided specification matrix */}
        <div className="mt-14">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D7C4E6]">
              Complete Supply Directory — All 7 Verticals
            </h3>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#E5D3F2] underline underline-offset-4 hover:text-white"
            >
              <span>Search &amp; Filter Catalogue</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="overflow-x-auto border border-white/15 bg-[#0D0D26]">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <caption className="visually-hidden">
                Mayank Enterprise product verticals, supplied product families,
                and dispatch scope
              </caption>
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.04] font-mono text-[11px] uppercase tracking-[0.16em] text-[#C59CE0]">
                  <th scope="col" className="px-5 py-3.5">
                    Vertical
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Core Product Lines Supplied
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Dispatch &amp; Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {productCategories.map((cat) => (
                  <tr
                    key={cat.slug}
                    className="transition-colors hover:bg-white/[0.03]"
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 align-top font-heading font-bold text-white"
                    >
                      <span className="mr-2 font-mono text-xs font-normal text-[#C59CE0]">
                        {cat.indexCode}
                      </span>
                      {cat.name}
                    </th>
                    <td className="px-5 py-4 align-top text-slate-300">
                      {cat.typicalItems.join(" · ")}
                    </td>
                    <td className="px-5 py-4 align-top">
                      <Link
                        href={`/products/${cat.slug}`}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#E5D3F2] hover:text-white"
                      >
                        <span>Explore</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
