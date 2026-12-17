import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { productCategories } from "@/data/categories";
import { MayankLogo } from "@/components/shared/MayankLogo";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#11112D] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Positioning */}
          <div className="lg:col-span-4">
            <MayankLogo variant="dark" showTagline />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              {siteConfig.positioningStatement} {siteConfig.summaryQuote}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-[2px] border border-white/15 bg-white/[0.04] px-3 py-2 font-mono text-xs text-slate-200">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-[#C59CE0]"
                aria-hidden="true"
              />
              <span>GSTIN: {siteConfig.gstNumber}</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppButton
                label="WhatsApp Enquiry"
                variant="primary"
                size="md"
                className="rounded-[2px]"
              />
              <Link
                href="/contact#enquiry-form"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[2px] border border-white/25 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#C59CE0] hover:text-[#E5D3F2]"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C59CE0]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Verticals */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C59CE0]">
              Supply Verticals
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {productCategories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/products/${category.slug}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <span className="font-mono text-[11px] text-slate-500">
                      {category.indexCode}
                    </span>
                    <span>{category.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Desk */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C59CE0]">
              Procurement Desk
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C59CE0]"
                  aria-hidden="true"
                />
                <span>{siteConfig.address.full}</span>
              </li>
              {siteConfig.contacts.map((person) => (
                <li key={person.phoneDisplay} className="flex items-start gap-2.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C59CE0]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-white">{person.name}</p>
                    <a
                      href={person.phoneHref}
                      className="font-mono text-xs text-slate-300 transition-colors hover:text-white"
                    >
                      {person.phoneDisplay}
                    </a>
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C59CE0]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-6 pb-16 text-xs text-slate-400 sm:flex-row sm:items-center sm:pb-2 sm:pr-48">
          <p>
            © {new Date().getFullYear()} {siteConfig.companyName}.{" "}
            {siteConfig.tagline}.
          </p>
          <a
            href="#main-content"
            className="font-mono uppercase tracking-[0.14em] text-slate-300 transition-colors hover:text-white"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
