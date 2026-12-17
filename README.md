# Mayank Enterprise — B2B Industrial Supply Platform

> **Powering Businesses With Innovation** · *"We don't just supply, we empower industries."*

Corporate B2B web platform and structured product catalogue for **Mayank Enterprise** — an industrial and hardware products supplier based in GIDC Vapi, Gujarat, India. Built for factory procurement teams, plant engineers, and contractors using an enquiry- and quotation-first conversion workflow (WhatsApp and validated RFQ enquiries, without e-commerce checkout).

---

## Key Capabilities & Routes

| Route | Purpose |
| --- | --- |
| `/` | Corporate overview, interactive 7-vertical accordion, industry sector tabs, 7-vertical supply matrix, work showcase, FAQ, and RFQ intake |
| `/about` | Company profile, mission, vision, business values, and B2B supply capabilities |
| `/products` | Searchable, filterable 26-item industrial supply directory with **Cards** and **Spec Table** views + modal quotation requests |
| `/products/[category]` | Dedicated static-generated pages for all 7 product verticals |
| `/industries` | Sector profiles for Manufacturing, Construction, Engineering, Chemical & Pharma, Textiles, and Infrastructure |
| `/our-work` | Official company identity poster and representative operational environments with native `<dialog>` lightbox |
| `/contact` | Verified contact persons, GIDC Vapi office address, GST registration, and validated RFQ form |
| `/api/enquiry` | Server-side validated enquiry endpoint with honeypot spam filtering and optional Resend / webhook dispatch |

### Seven Supply Verticals
1. **Contract Supply** (`contract-supply`)
2. **Industrial Hardware** (`industrial-hardware`)
3. **Welding Consumables** (`welding-consumables`)
4. **Machineries & Cutting Tools** (`machineries-and-cutting-tools`)
5. **Safety Accessories** (`safety-accessories`)
6. **Abrasives & Fasteners** (`abrasives-and-fasteners`)
7. **Power Tools** (`power-tools`)

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack, Static Site Generation)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`Manrope`, `Inter`, and `IBM Plex Mono` via `next/font/google`)
- **Motion & Icons:** Framer Motion, Lucide React
- **SEO:** Route-specific metadata, `LocalBusiness` JSON-LD, `sitemap.xml`, `robots.txt`

---

## Local Development

### Prerequisites
- Node.js `>= 20.x` (verified on Node `v24.14.1`)
- npm `>= 10.x`

### Setup

```bash
git clone https://github.com/pandeyaayush019ap-dev/mayank-enterprise-website.git
cd mayank-enterprise-website
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Create optimized production build |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint across the codebase |
| `npx tsc --noEmit` | Run strict TypeScript type-checking |

---

## Environment Variables

Copy [`.env.example`](.env.example) to `.env.local` and supply credentials only when ready for production email dispatch:

```env
# Optional canonical domain once purchased and verified
NEXT_PUBLIC_SITE_URL=

# Optional email delivery via Resend
RESEND_API_KEY=
ENQUIRY_FROM_EMAIL=
ENQUIRY_TO_EMAIL=mayankenterprisesvapi@gmail.com

# Optional webhook fallback
ENQUIRY_WEBHOOK_URL=
```

When email/webhook credentials are omitted, `/api/enquiry` validates payloads server-side and returns HTTP `503` (`EMAIL_PROVIDER_NOT_CONFIGURED`), prompting users to dispatch their validated enquiry directly via WhatsApp or `mailto:` rather than displaying a false confirmation.

---

## Project Structure

```text
src/
├── app/                   # App Router pages, API route, sitemap, robots, global styles
├── components/
│   ├── forms/             # Validated RFQ enquiry form
│   ├── home/              # Homepage architectural sections
│   ├── layout/            # Sticky responsive header & corporate footer
│   ├── products/          # Product cards, catalogue filters, spec table, quote dialog
│   ├── shared/            # Brand logo, page hero, WhatsApp CTAs, icon mapper
│   └── work/              # Filterable environment gallery & native modal lightbox
├── config/                # Central business identity, contacts, strengths, navigation
├── data/                  # Typed categories, product lines, industries, gallery items
├── lib/                   # WhatsApp URL builder, form validation, SEO metadata helpers
└── types/                 # TypeScript domain interfaces
public/images/             # SVG logo, supplied corporate poster, industrial photography
```

---

## Pre-Launch Verification Checklist

- [ ] Confirm final character of GSTIN (`24GQIPP2254K1ZI`) and email spelling (`mayankenterprisesvapi@gmail.com`) with the business owner.
- [ ] Replace representative imagery and placeholder product lines with verified warehouse photographs, brand names, and confirmed SKU specifications.
- [ ] Add verified Google Maps pin coordinates/embed on `/contact`.
- [ ] Configure `NEXT_PUBLIC_SITE_URL` and mail credentials (`RESEND_API_KEY` + `ENQUIRY_FROM_EMAIL`, or `ENQUIRY_WEBHOOK_URL`) in deployment settings.

---

© Mayank Enterprise. All rights reserved.
