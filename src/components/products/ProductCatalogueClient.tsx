"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Info, LayoutGrid, List, Search, X } from "lucide-react";
import type { CategorySlug, Product, ProductCategory } from "@/types/product";
import { ProductCard } from "@/components/products/ProductCard";
import { CategoryIcon } from "@/components/shared/CategoryIcon";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { QuoteDialog } from "@/components/products/QuoteDialog";

interface ProductCatalogueClientProps {
  categories: ProductCategory[];
  products: Product[];
  initialCategory?: CategorySlug | "all";
  lockCategory?: boolean;
}

export function ProductCatalogueClient({
  categories,
  products,
  initialCategory = "all",
  lockCategory = false,
}: ProductCatalogueClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    CategorySlug | "all"
  >(initialCategory);
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [tableQuoteTarget, setTableQuoteTarget] = useState<string>("");

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.categorySlug === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;

      return (
        item.name.toLowerCase().includes(normalized) ||
        item.categoryName.toLowerCase().includes(normalized) ||
        item.subGroup.toLowerCase().includes(normalized) ||
        item.shortDescription.toLowerCase().includes(normalized) ||
        item.inquiryReference.toLowerCase().includes(normalized) ||
        item.applications.some((a) => a.toLowerCase().includes(normalized))
      );
    });
  }, [products, selectedCategory, query]);

  const activeCategoryObj = categories.find(
    (c) => c.slug === selectedCategory
  );

  return (
    <div className="space-y-6">
      {/* Procurement notice */}
      <div className="flex flex-col gap-3 border border-[#11112D]/15 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-[#6B287F]"
            aria-hidden="true"
          />
          <div className="text-sm">
            <p className="font-semibold text-[#11112D]">
              Enquiry &amp; Quotation-Based B2B Supply Directory
            </p>
            <p className="mt-0.5 text-[#4A4A68]">
              Product lines below reflect our core industrial supply range.
              Exact grades, brand options, sizes, and GST pricing are confirmed
              directly on quotation.
            </p>
          </div>
        </div>
        <WhatsAppButton
          categoryName={activeCategoryObj?.name}
          label="Share Material List"
          size="sm"
          className="shrink-0 rounded-[2px]"
        />
      </div>

      {/* Search, View Toggle, and Category Filters */}
      <search className="border border-[#11112D]/15 bg-white p-4 sm:p-5">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="flex-1">
            <label
              htmlFor="catalogue-search"
              className="block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A4A68]"
            >
              Search Supply Catalogue
            </label>
            <div className="relative mt-1.5">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4A4A68]"
                aria-hidden="true"
              />
              <input
                id="catalogue-search"
                name="q"
                type="search"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search item, category, application, or code (e.g., valves, E6013/MIG, carbide, PPE, SS bolts)..."
                className="enquiry-control w-full rounded-[2px] border border-[#11112D]/20 bg-[#F7F5FA] py-2.5 pr-10 pl-10 text-sm text-[#11112D] placeholder:text-slate-500"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2.5 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[2px] text-[#4A4A68] hover:bg-black/5 hover:text-[#11112D]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs text-[#4A4A68]">
              Showing{" "}
              <span className="font-semibold text-[#11112D]">
                {filteredProducts.length}
              </span>{" "}
              of {products.length} items
            </p>

            {/* View mode toggle: Grid vs B2B Spec Table */}
            <div
              className="inline-flex border border-[#11112D]/20 bg-[#F7F5FA]"
              role="group"
              aria-label="Catalogue view mode"
            >
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                className={`inline-flex min-h-[40px] items-center gap-1.5 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#11112D] text-white"
                    : "text-[#11112D] hover:bg-white"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                aria-pressed={viewMode === "table"}
                className={`inline-flex min-h-[40px] items-center gap-1.5 border-l border-[#11112D]/20 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                  viewMode === "table"
                    ? "bg-[#11112D] text-white"
                    : "text-[#11112D] hover:bg-white"
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Spec Table</span>
              </button>
            </div>
          </div>
        </form>

        {/* Category Filter Bar */}
        {!lockCategory ? (
          <div
            className="mt-4 flex flex-wrap gap-2 border-t border-[#11112D]/10 pt-4"
            role="group"
            aria-label="Filter by product category"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              aria-pressed={selectedCategory === "all"}
              className={`inline-flex min-h-[38px] items-center rounded-[2px] border px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === "all"
                  ? "border-[#11112D] bg-[#11112D] text-white"
                  : "border-[#11112D]/15 bg-[#F7F5FA] text-[#11112D] hover:border-[#42115D]"
              }`}
            >
              All Verticals ({products.length})
            </button>

            {categories.map((cat) => {
              const active = selectedCategory === cat.slug;
              const count = products.filter(
                (p) => p.categorySlug === cat.slug
              ).length;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  aria-pressed={active}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-[2px] border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-[#42115D] bg-[#42115D] text-white"
                      : "border-[#11112D]/15 bg-[#F7F5FA] text-[#11112D] hover:border-[#42115D]"
                  }`}
                >
                  <CategoryIcon name={cat.iconName} className="h-3.5 w-3.5" />
                  <span>{cat.name}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "text-[#E5D3F2]" : "text-[#4A4A68]"
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}
      </search>

      {/* Results: Card Grid or Industrial Spec Table */}
      {filteredProducts.length > 0 ? (
        viewMode === "grid" ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#11112D]/15 bg-white">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <caption className="visually-hidden">
                Mayank Enterprise itemized industrial supply table
              </caption>
              <thead>
                <tr className="border-b border-[#11112D]/15 bg-[#11112D] font-mono text-[11px] uppercase tracking-[0.14em] text-[#E5D3F2]">
                  <th scope="col" className="px-4 py-3.5">
                    Ref Code
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Product Line &amp; Sub-Group
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Vertical
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Applications
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Supply Basis
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Enquiry
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#11112D]/10">
                {filteredProducts.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F7F5FA]">
                    <td className="px-4 py-3.5 align-top font-mono text-xs font-semibold text-[#6B287F]">
                      {item.inquiryReference}
                    </td>
                    <th scope="row" className="px-4 py-3.5 align-top font-normal">
                      <p className="font-heading font-bold text-[#11112D]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#4A4A68]">
                        {item.subGroup} — {item.shortDescription}
                      </p>
                    </th>
                    <td className="px-4 py-3.5 align-top text-xs font-medium text-[#11112D]">
                      <Link
                        href={`/products/${item.categorySlug}`}
                        className="hover:text-[#42115D] hover:underline"
                      >
                        {item.categoryName}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs text-[#4A4A68]">
                      {item.applications.join(", ")}
                    </td>
                    <td className="px-4 py-3.5 align-top font-mono text-xs text-[#11112D]">
                      {item.supplyUnit}
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <div className="flex flex-col gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setTableQuoteTarget(
                              `${item.name} (${item.inquiryReference})`
                            )
                          }
                          aria-label={`Request quote for ${item.name}`}
                          className="inline-flex min-h-[34px] items-center justify-center gap-1 whitespace-nowrap rounded-[2px] bg-[#42115D] px-3 py-1 text-xs font-semibold text-white hover:bg-[#6B287F]"
                        >
                          <span>Request Quote</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <WhatsAppButton
                          productName={item.name}
                          categoryName={item.categoryName}
                          inquiryReference={item.inquiryReference}
                          label="WhatsApp"
                          variant="outline"
                          size="sm"
                          className="min-h-[34px] rounded-[2px] py-1"
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : (
        <div className="border border-[#11112D]/15 bg-white p-10 text-center">
          <p className="font-heading text-lg font-bold text-[#11112D]">
            No matching items in the directory
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#4A4A68]">
            Looking for a specific industrial component, grade, or bulk item?
            Send your requirement directly to our procurement desk.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                if (!lockCategory) setSelectedCategory("all");
              }}
              className="inline-flex min-h-[42px] items-center rounded-[2px] border border-[#11112D]/20 bg-white px-4 py-2 text-sm font-semibold text-[#11112D] hover:bg-[#F7F5FA]"
            >
              Reset Search
            </button>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex min-h-[42px] items-center rounded-[2px] bg-[#42115D] px-5 py-2 text-sm font-semibold text-white hover:bg-[#6B287F]"
            >
              Submit Custom Requirement
            </Link>
          </div>
        </div>
      )}

      <QuoteDialog
        open={Boolean(tableQuoteTarget)}
        onClose={() => setTableQuoteTarget("")}
        productName={tableQuoteTarget}
      />
    </div>
  );
}
