import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getCategoryBySlug, productCategories } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { ProductCatalogueClient } from "@/components/products/ProductCatalogueClient";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { ConversionSplitSection } from "@/components/home/ConversionSplitSection";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return productCategories.map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { category } = await params;
  const categoryData = getCategoryBySlug(category);

  if (!categoryData) {
    return buildPageMetadata({
      title: "Category Not Found",
      description: "The requested industrial product category could not be found.",
      path: `/products/${category}`,
    });
  }

  return buildPageMetadata({
    title: categoryData.name,
    description: `${categoryData.name} from Mayank Enterprise — ${categoryData.summary}`,
    path: `/products/${categoryData.slug}`,
  });
}

export default async function CategoryDetailPage({
  params,
}: CategoryPageProps) {
  const { category } = await params;
  const categoryData = getCategoryBySlug(category);

  if (!categoryData) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(categoryData.slug);

  return (
    <>
      <PageHero
        eyebrow={`Vertical ${categoryData.indexCode} · ${categoryData.dispatchModel}`}
        title={categoryData.name}
        description={categoryData.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: categoryData.name },
        ]}
      />

      <section className="border-b border-[#11112D]/12 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#6B287F]">
                Supply Scope in {categoryData.name}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#11112D]">
                {categoryData.supplyScope.map((scope) => (
                  <li key={scope} className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#6B287F]"
                      aria-hidden="true"
                    />
                    <span>{scope}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-[2px] border border-[#11112D]/20 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#11112D] hover:bg-[#F7F5FA]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All 7 Verticals</span>
              </Link>
              <WhatsAppButton
                categoryName={categoryData.name}
                label={`Enquire About ${categoryData.shortName}`}
                size="md"
                className="rounded-[2px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="blueprint-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalogueClient
            categories={productCategories}
            products={categoryProducts}
            initialCategory={categoryData.slug}
            lockCategory
          />
        </div>
      </section>

      <ConversionSplitSection />
    </>
  );
}
