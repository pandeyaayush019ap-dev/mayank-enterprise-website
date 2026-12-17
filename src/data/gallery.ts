import type { GalleryItem } from "@/types/product";

export const galleryItems: GalleryItem[] = [
  {
    id: "supplied-poster",
    indexCode: "01",
    title: "Mayank Enterprise Corporate Profile Poster",
    category: "Company Reference",
    caption:
      "Supplied company identity poster showcasing Mayank Enterprise's seven product verticals, industries served, and GIDC Vapi contact details.",
    image: "/images/reference/company-poster.jpg",
    imageAlt:
      "Official Mayank Enterprise corporate poster featuring logo, product categories, and Vapi GIDC contact information",
    isSuppliedAsset: true,
  },
  {
    id: "warehouse-ops",
    indexCode: "02",
    title: "Ready-Stock Inventory & Racking Environment",
    category: "Warehouse Operations",
    caption:
      "Representative warehousing and dispatch environment supporting immediate stock fulfillment and scheduled contract replenishment.",
    image: "/images/gallery/warehouse-operations.jpg",
    imageAlt:
      "Representative industrial warehouse aisle with organized heavy-duty pallet racking",
    isSuppliedAsset: false,
  },
  {
    id: "hardware-stock",
    indexCode: "03",
    title: "Precision Fasteners, Valves & Mechanical Hardware",
    category: "Industrial Supply",
    caption:
      "Representative presentation of industrial bolts, bearings, valves, and machined fittings supplied to manufacturing and process plants.",
    image: "/images/gallery/hardware-fasteners.jpg",
    imageAlt:
      "Stainless steel bolts, dark oxide fasteners, bearings, and brass valves arranged on dark slate",
    isSuppliedAsset: false,
  },
  {
    id: "welding-env",
    indexCode: "04",
    title: "Welding & Metal Fabrication Support",
    category: "Industrial Supply",
    caption:
      "Representative fabrication environment served with welding electrodes, filler wires, holders, and protective welding equipment.",
    image: "/images/gallery/welding-fabrication.jpg",
    imageAlt: "Representative industrial welding and metal fabrication bay",
    isSuppliedAsset: false,
  },
  {
    id: "machinery-tools",
    indexCode: "05",
    title: "Machineries, Cutting Tooling & Power Tools",
    category: "Machinery & Equipment",
    caption:
      "Representative workshop tooling lineup spanning carbide end mills, cordless rotary tools, and reinforced abrasive discs.",
    image: "/images/gallery/machinery-cutting-tools.jpg",
    imageAlt:
      "Representative CNC carbide cutters, cordless drill, and abrasive grinding wheels",
    isSuppliedAsset: false,
  },
  {
    id: "safety-gear",
    indexCode: "06",
    title: "Personal Protective Equipment & Site Safety",
    category: "Safety & Gear",
    caption:
      "Representative industrial PPE assortment including hard hats, impact eyewear, work gloves, and welding face protection.",
    image: "/images/gallery/safety-ppe.jpg",
    imageAlt:
      "Representative industrial safety helmets, protective goggles, gloves, and welding shield",
    isSuppliedAsset: false,
  },
];
