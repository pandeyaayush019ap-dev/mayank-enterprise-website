import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const fullTitle = `${title} | ${siteConfig.companyName}`;
  const canonicalUrl = siteConfig.siteUrl
    ? `${siteConfig.siteUrl.replace(/\/$/, "")}${path}`
    : undefined;

  return {
    title: fullTitle,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      siteName: siteConfig.companyName,
      locale: "en_IN",
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      images: [
        {
          url: "/images/gallery/warehouse-operations.jpg",
          width: 1200,
          height: 675,
          alt: `${siteConfig.companyName} — ${siteConfig.businessCategory}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WholesaleStore",
    name: siteConfig.companyName,
    description: `${siteConfig.businessCategory}. ${siteConfig.summaryQuote}`,
    slogan: siteConfig.tagline,
    email: siteConfig.email,
    telephone: siteConfig.contacts[0].phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: ["Vapi", "GIDC Vapi", "Gujarat", "India"],
    ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
  };
}
