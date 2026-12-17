"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/product";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { QuoteDialog } from "@/components/products/QuoteDialog";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <>
      <article className="group flex flex-col border border-[#11112D]/15 bg-white transition-colors hover:border-[#42115D]">
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#11112D]/10 bg-[#11112D]">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute top-2.5 left-2.5">
            <Link
              href={`/products/${product.categorySlug}`}
              className="inline-block border border-white/20 bg-[#11112D]/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:bg-[#42115D]"
            >
              {product.categoryName}
            </Link>
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 bottom-2.5 h-3 w-3 border-r border-b border-white/60"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B287F]">
            <span>{product.inquiryReference}</span>
            <span className="text-[#4A4A68]">{product.subGroup}</span>
          </div>

          <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-[#11112D]">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4A4A68]">
            {product.shortDescription}
          </p>

          <dl className="mt-4 divide-y divide-[#11112D]/10 border-y border-[#11112D]/10 text-xs">
            <div className="flex items-center justify-between gap-3 py-2">
              <dt className="font-mono uppercase tracking-wider text-[#4A4A68]">
                Supply Basis
              </dt>
              <dd className="font-semibold text-[#11112D]">
                {product.supplyUnit}
              </dd>
            </div>
            <div className="py-2">
              <dt className="font-mono uppercase tracking-wider text-[#4A4A68]">
                Typical Use
              </dt>
              <dd className="mt-1 text-[#11112D]">
                {product.applications.join(" · ")}
              </dd>
            </div>
          </dl>

          <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-[2px] bg-[#42115D] px-3 py-2 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#6B287F]"
            >
              <span>Request Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <WhatsAppButton
              productName={product.name}
              categoryName={product.categoryName}
              inquiryReference={product.inquiryReference}
              label="WhatsApp"
              variant="outline"
              size="sm"
              className="rounded-[2px]"
            />
          </div>
        </div>
      </article>

      <QuoteDialog
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        productName={`${product.name} (${product.inquiryReference})`}
      />
    </>
  );
}
