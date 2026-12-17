"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { industries } from "@/data/industries";
import { getCategoryBySlug } from "@/data/categories";

export function IndustriesTabSection() {
  const [activeId, setActiveId] = useState(industries[0].id);
  const current =
    industries.find((sector) => sector.id === activeId) ?? industries[0];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border border-[#11112D]/15 bg-[#ECE9F3] p-6 sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Interactive Sector Selector */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#6B287F]">
                02 / Built for Your Industry
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#11112D] sm:text-4xl">
                Built for the way Indian industry operates.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4A4A68] sm:text-base">
                Select a sector below to review typical procurement requirements
                and matching product verticals from Mayank Enterprise.
              </p>

              {/* Sector Tabs */}
              <div
                className="mt-6 flex flex-wrap gap-2"
                role="tablist"
                aria-label="Industries served"
              >
                {industries.map((sector) => {
                  const selected = sector.id === current.id;
                  return (
                    <button
                      key={sector.id}
                      id={`sector-tab-${sector.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`sector-panel-${sector.id}`}
                      onClick={() => setActiveId(sector.id)}
                      className={`inline-flex min-h-[40px] items-center gap-2 rounded-[2px] border px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
                        selected
                          ? "border-[#11112D] bg-[#11112D] text-white"
                          : "border-[#11112D]/15 bg-white text-[#11112D] hover:border-[#42115D]"
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] ${
                          selected ? "text-[#C59CE0]" : "text-[#6B287F]"
                        }`}
                      >
                        {sector.indexCode}
                      </span>
                      <span>{sector.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Sector Detail */}
              <div
                id={`sector-panel-${current.id}`}
                role="tabpanel"
                aria-labelledby={`sector-tab-${current.id}`}
                className="mt-7 border-t border-[#11112D]/15 pt-6"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#42115D]">
                  {current.tagline}
                </p>
                <p className="mt-2 text-base leading-relaxed text-[#11112D]">
                  {current.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {current.typicalSupplyFocus.map((focus) => (
                    <li
                      key={focus}
                      className="flex items-start gap-2.5 text-sm text-[#4A4A68]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#6B287F]"
                        aria-hidden="true"
                      />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {current.relevantCategories.map((slug) => {
                    const cat = getCategoryBySlug(slug);
                    if (!cat) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/products/${slug}`}
                        className="rounded-[2px] border border-[#11112D]/15 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#11112D] transition-colors hover:border-[#42115D] hover:text-[#42115D]"
                      >
                        {cat.name}
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/industries#${current.id}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#42115D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6B287F]"
                  >
                    <span>Explore {current.name} Supply</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/industries"
                    className="font-mono text-xs font-semibold uppercase tracking-wider text-[#42115D] underline underline-offset-4 hover:text-[#11112D]"
                  >
                    View all 6 sectors →
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Framed Sector Photograph */}
            <div className="lg:col-span-5">
              <div className="relative border border-[#11112D]/15 bg-white p-2.5 shadow-sm">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#11112D]">
                  <Image
                    src={current.image}
                    alt={current.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute bottom-3 left-3 border border-[#11112D]/20 bg-white/95 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#11112D] shadow-sm">
                    SECTOR {current.indexCode} · {current.name}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
