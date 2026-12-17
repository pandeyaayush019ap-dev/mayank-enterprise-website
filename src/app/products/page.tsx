import Link from "next/link";
import { productCategories } from "@/data/categories";
import { products } from "@/data/products";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { ProductCatalogueClient } from "@/components/products/ProductCatalogueClient";
import { CategoryIcon } from "@/components/shared/CategoryIcon";
import { ConversionSplitSection } from "@/components/home/ConversionSplitSection";

export const metadata = buildPageMetadata({
  title: "Product Catalogue",
  description:
    "Browse Mayank Enterprise's complete industrial product catalogue across Contract Supply, Industrial Hardware, Welding Consumables, Machineries & Cutting Tools, Safety Accessories, Abrasives & Fasteners, and Power Tools.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Industrial Supply Directory"
        title="Complete Product Catalogue"
        description="Explore 26 structured product lines across seven industrial verticals. Switch between visual cards and the procurement specification table, or request a quotation directly."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      {/* Dedicated Category Pages Directory */}
      <section className="border-b border-[#11112D]/12 bg-white py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A4A68]">
              Vertical Pages:
            </span>
            {productCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[2px] border border-[#11112D]/15 bg-[#F7F5FA] px-3 py-1.5 text-xs font-semibold text-[#11112D] transition-colors hover:border-[#42115D] hover:text-[#42115D]"
              >
                <CategoryIcon
                  name={cat.iconName}
                  className="h-3.5 w-3.5 text-[#6B287F]"
                />
                <span className="font-mono text-[10px] text-[#6B287F]">
                  {cat.indexCode}
                </span>
                <span>{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="blueprint-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalogueClient
            categories={productCategories}
            products={products}
          />
        </div>
      </section>

      <ConversionSplitSection />
    </>
  );
}
