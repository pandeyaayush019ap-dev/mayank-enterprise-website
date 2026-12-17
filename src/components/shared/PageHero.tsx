import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#11112D] py-14 text-white sm:py-18">
      <div
        className="industrial-grid-dark absolute inset-0 opacity-55"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#42115D]/35 to-transparent"
        aria-hidden="true"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-4 hidden h-4 w-4 border-t border-l border-white/25 lg:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-4 hidden h-4 w-4 border-r border-b border-[#8A55A5] lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  {idx > 0 ? (
                    <ChevronRight
                      className="h-3.5 w-3.5 text-slate-600"
                      aria-hidden="true"
                    />
                  ) : null}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-white"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#D7C4E6]" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C59CE0]">
          <span className="inline-block h-2 w-2 bg-[#8A55A5]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
        <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
