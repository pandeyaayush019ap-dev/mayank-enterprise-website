"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { productCategories } from "@/data/categories";
import { CategoryIcon } from "@/components/shared/CategoryIcon";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export function VerticalsAccordionSection() {
  const [openSlug, setOpenSlug] = useState<string>(productCategories[0].slug);

  return (
    <section className="blueprint-canvas border-b border-[#11112D]/12 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Voltline-style section header with full horizontal hairline */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#6B287F]">
              01 / What We Do
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#11112D] sm:text-4xl">
              Seven Supply Verticals. One Dependable Partner.
            </h2>
          </div>
          <div
            className="hidden h-px flex-1 bg-[#11112D]/15 lg:mx-8 lg:block"
            aria-hidden="true"
          />
          <Link
            href="/products"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[2px] border border-[#11112D]/25 bg-white px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#11112D] transition-colors hover:border-[#42115D] hover:text-[#42115D]"
          >
            <span>Full Catalogue</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Steelcraft-style interactive numbered accordion */}
        <div className="mt-10 divide-y divide-[#11112D]/15 border-y border-[#11112D]/15 bg-white">
          {productCategories.map((cat) => {
            const isOpen = openSlug === cat.slug;
            return (
              <div key={cat.slug} className="transition-colors">
                <button
                  type="button"
                  onClick={() =>
                    setOpenSlug((prev) => (prev === cat.slug ? "" : cat.slug))
                  }
                  aria-expanded={isOpen}
                  aria-controls={`vertical-panel-${cat.slug}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#F7F5FA] sm:px-7"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-mono text-sm font-semibold text-[#6B287F]">
                      {cat.indexCode}
                    </span>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-[#11112D]/12 bg-[#F7F5FA] text-[#11112D]">
                      <CategoryIcon name={cat.iconName} className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="font-heading text-lg font-bold text-[#11112D] sm:text-xl">
                        {cat.name}
                      </span>
                      <span className="mt-0.5 hidden text-xs text-[#4A4A68] sm:block">
                        {cat.typicalItems.slice(0, 3).join(" · ")}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border transition-colors ${
                      isOpen
                        ? "border-[#42115D] bg-[#42115D] text-white"
                        : "border-[#11112D]/20 bg-white text-[#42115D]"
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isOpen ? (
                  <div
                    id={`vertical-panel-${cat.slug}`}
                    className="grid gap-8 border-t border-[#11112D]/10 bg-[#F7F5FA] px-5 py-7 sm:px-7 lg:grid-cols-12"
                  >
                    <div className="flex flex-col justify-between lg:col-span-7">
                      <div>
                        <p className="text-base leading-relaxed text-[#4A4A68]">
                          {cat.summary}
                        </p>

                        <dl className="mt-6 divide-y divide-[#11112D]/12 border-y border-[#11112D]/12 text-sm">
                          <div className="grid gap-2 py-3 sm:grid-cols-12">
                            <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6B287F] sm:col-span-4">
                              Supplied Items
                            </dt>
                            <dd className="text-[#11112D] sm:col-span-8">
                              {cat.typicalItems.join(", ")}
                            </dd>
                          </div>
                          <div className="grid gap-2 py-3 sm:grid-cols-12">
                            <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6B287F] sm:col-span-4">
                              Supply Scope
                            </dt>
                            <dd className="text-[#4A4A68] sm:col-span-8">
                              {cat.supplyScope.join(" · ")}
                            </dd>
                          </div>
                          <div className="grid gap-2 py-3 sm:grid-cols-12">
                            <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6B287F] sm:col-span-4">
                              Dispatch Model
                            </dt>
                            <dd className="font-medium text-[#11112D] sm:col-span-8">
                              {cat.dispatchModel}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <Link
                          href={`/products/${cat.slug}`}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#11112D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#42115D]"
                        >
                          <span>View {cat.shortName} Items</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <WhatsAppButton
                          categoryName={cat.name}
                          label="Enquire on WhatsApp"
                          variant="outline"
                          size="md"
                          className="rounded-[2px]"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <div className="border border-[#11112D]/15 bg-white p-2">
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#11112D]">
                          <Image
                            src={cat.image}
                            alt={cat.imageAlt}
                            fill
                            loading="lazy"
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex items-center justify-between pt-2 font-mono text-[11px] uppercase tracking-wider text-[#4A4A68]">
                          <span>VERTICAL / {cat.indexCode}</span>
                          <span className="text-[#42115D]">{cat.shortName}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
