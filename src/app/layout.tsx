import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Manrope } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { siteConfig } from "@/config/site";
import { buildLocalBusinessJsonLd } from "@/lib/seo";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.companyName} | Industrial & Hardware Products Supplier`,
  description: `${siteConfig.positioningStatement} ${siteConfig.summaryQuote}`,
  keywords: [
    "Mayank Enterprise",
    "Industrial Hardware Supplier Vapi",
    "GIDC Vapi Industrial Supply",
    "Welding Consumables",
    "Safety Accessories",
    "Power Tools",
    "Abrasives and Fasteners",
    "Contract Supply",
  ],
  openGraph: {
    title: `${siteConfig.companyName} — ${siteConfig.tagline}`,
    description: siteConfig.heroSupportingCopy,
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.companyName,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildLocalBusinessJsonLd();

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F5FA] text-[#11112D]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionConfig reducedMotion="user">
          <a href="#main-content" className="skip-link visually-hidden">
            Skip to main content
          </a>
          <SiteHeader />
          <div className="relative flex flex-1">
            {/* Voltline-inspired subtle vertical specification rail on wide screens */}
            <aside
              aria-hidden="true"
              className="hidden w-10 shrink-0 border-r border-[#11112D]/10 bg-white/80 xl:flex xl:flex-col xl:items-center xl:justify-between xl:py-8"
            >
              <span className="h-2 w-2 bg-[#6B287F]" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-[#4A4A68] [writing-mode:vertical-rl] rotate-180">
                MAYANK ENTERPRISE · INDUSTRIAL &amp; HARDWARE SUPPLY · GIDC VAPI
              </span>
              <span className="font-mono text-[10px] font-semibold text-[#6B287F] [writing-mode:vertical-rl] rotate-180">
                398191
              </span>
            </aside>
            <main
              id="main-content"
              tabIndex={-1}
              className="min-w-0 flex-1 outline-none"
            >
              {children}
            </main>
          </div>
          <SiteFooter />
          <FloatingWhatsApp />
        </MotionConfig>
      </body>
    </html>
  );
}
