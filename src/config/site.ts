export interface ContactPerson {
  name: string;
  role: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
}

export const siteConfig = {
  companyName: "Mayank Enterprise",
  legalDisplayName: "MAYANK ENTERPRISE",
  tagline: "POWERING BUSINESSES WITH INNOVATION",
  positioningStatement: "We don't just supply, we empower industries.",
  summaryQuote:
    "We supply, support and deliver end-to-end industrial and hardware solutions for a stronger, more efficient tomorrow.",
  heroHeadline: "Industrial Solutions. Reliable Supply. Stronger Businesses.",
  heroSupportingCopy:
    "Your dependable partner for industrial hardware, machinery, safety equipment and end-to-end supply solutions.",
  businessCategory: "Industrial and Hardware Products Supplier",
  serviceRegion: "GIDC Vapi & Industrial Corridors across Gujarat & India",
  /**
   * Domain is intentionally unset until purchased and verified.
   * Canonical URLs fall back to relative paths or NEXT_PUBLIC_SITE_URL when configured.
   */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  email: "mayankenterprisesvapi@gmail.com",
  gstNumber: "24GQIPP2254K1ZI",
  gstVerifiedNote:
    "Transcribed from company poster; verify final character with owner before live launch.",
  address: {
    line1: "DN Complex, Shop No. 1, J Type",
    line2: "Near Mother Teresa High School, GIDC",
    city: "Vapi",
    postalCode: "398191",
    state: "Gujarat",
    country: "India",
    full: "DN Complex, Shop No. 1, J Type, Near Mother Teresa High School, GIDC, Vapi - 398191, Gujarat, India",
  },
  contacts: [
    {
      name: "Mayank Pandey",
      role: "Primary Contact & Enquiries",
      phoneDisplay: "+91 93273 19695",
      phoneHref: "tel:+919327319695",
      whatsappDigits: "919327319695",
    },
    {
      name: "Shiv Narayan Pandey",
      role: "Operations & Supply Support",
      phoneDisplay: "+91 91063 27592",
      phoneHref: "tel:+919106327592",
      whatsappDigits: "919106327592",
    },
  ] satisfies ContactPerson[],
  primaryWhatsAppDigits: "919327319695",
  defaultWhatsAppMessage:
    "Hello Mayank Enterprise, I would like to enquire about your industrial and hardware products.",
  strengths: [
    {
      title: "Premium Quality",
      description: "Products sourced from trusted manufacturers.",
    },
    {
      title: "Ready Stock",
      description: "Vast inventory maintained for immediate dispatch.",
    },
    {
      title: "Reliable Support",
      description: "Responsive guidance committed to your business growth.",
    },
    {
      title: "End-to-End Industrial Supply",
      description: "Consolidated procurement across tools, hardware, and PPE.",
    },
    {
      title: "Authorized Quality Brands",
      description: "Dependable industrial-grade lines for plant operations.",
    },
    {
      title: "Bulk Order Capability",
      description: "Scalable fulfillment for plant turnarounds and ongoing contracts.",
    },
    {
      title: "On-Time GIDC-Wide Delivery",
      description: "Dependable dispatch supporting Vapi GIDC and regional units.",
    },
    {
      title: "Transparent GST Invoicing",
      description: "Compliant B2B billing and documentation for procurement teams.",
    },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Industries", href: "/industries" },
    { label: "Our Work", href: "/our-work" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
