import type { ProductCategory } from "@/types/product";

export const productCategories: ProductCategory[] = [
  {
    slug: "contract-supply",
    indexCode: "01",
    name: "Contract Supply",
    shortName: "Contract Supply",
    summary:
      "Scheduled industrial consumables, plant maintenance replenishment, and consolidated B2B rate-contract fulfillment.",
    dispatchModel: "Scheduled & PO-based bulk dispatch",
    supplyScope: [
      "Recurring monthly MRO consumables",
      "Consolidated multi-category billing",
      "Shutdown & project mobilization kits",
    ],
    typicalItems: [
      "Annual MRO Rate Contracts",
      "Monthly Plant Store Replenishment",
      "Shutdown & Turnaround Supply Kits",
      "Contractor Site Mobilization Lots",
    ],
    image: "/images/gallery/warehouse-operations.jpg",
    imageAlt:
      "Organized industrial warehouse racking prepared for contract supply dispatch",
    iconName: "FileCheck2",
  },
  {
    slug: "industrial-hardware",
    indexCode: "02",
    name: "Industrial Hardware",
    shortName: "Industrial Hardware",
    summary:
      "Core mechanical fittings, industrial valves, bearings, flanges, and plant maintenance hardware.",
    dispatchModel: "Ready stock & bulk carton supply",
    supplyScope: [
      "Process valves & pipe fittings",
      "Bearings & mechanical transmission",
      "Structural clamps & workshop hardware",
    ],
    typicalItems: [
      "Industrial Ball, Gate & Check Valves",
      "Pipe Flanges, Unions & Couplings",
      "Deep Groove & Roller Bearings",
      "Heavy-Duty Clamps, Hinges & Brackets",
      "Lubrication Fittings & Grease Guns",
    ],
    image: "/images/gallery/hardware-fasteners.jpg",
    imageAlt:
      "Precision stainless steel bolts, bearings, and industrial brass valves on dark slate",
    iconName: "Cog",
  },
  {
    slug: "welding-consumables",
    indexCode: "03",
    name: "Welding Consumables",
    shortName: "Welding Consumables",
    summary:
      "Arc electrodes, MIG/TIG filler wires, welding holders, cables, and fabrication shop consumables.",
    dispatchModel: "Ready stock & fabrication lot supply",
    supplyScope: [
      "MS & SS welding electrodes",
      "MIG spool wires & TIG filler rods",
      "Holders, earth clamps & torch spares",
    ],
    typicalItems: [
      "Mild Steel & Low-Hydrogen Electrodes",
      "Stainless Steel Welding Electrodes",
      "MIG Solid & Flux-Cored Spool Wires",
      "TIG Filler Rods & Tungsten Electrodes",
      "Electrode Holders, Earth Clamps & Cables",
    ],
    image: "/images/gallery/welding-fabrication.jpg",
    imageAlt:
      "Industrial welder performing precision metal fabrication in a manufacturing bay",
    iconName: "Flame",
  },
  {
    slug: "machineries-and-cutting-tools",
    indexCode: "04",
    name: "Machineries & Cutting Tools",
    shortName: "Machineries & Cutting",
    summary:
      "Workshop machineries, precision carbide & HSS cutting tooling, and metalworking equipment.",
    dispatchModel: "Order & ready-stock workshop supply",
    supplyScope: [
      "Carbide & HSS rotary cutting tools",
      "Threading taps, dies & hole saws",
      "Bench drills, grinders & chop saws",
    ],
    typicalItems: [
      "Solid Carbide End Mills & Milling Cutters",
      "HSS Twist Drills, Taps & Reamers",
      "Indexable Turning & Milling Inserts",
      "Bench Drilling & Pillar Drill Machines",
      "Metal Cut-Off Saws & Bench Grinders",
    ],
    image: "/images/gallery/machinery-cutting-tools.jpg",
    imageAlt:
      "Precision carbide cutting tools, rotary machinery, and industrial grinding equipment",
    iconName: "Scissors",
  },
  {
    slug: "safety-accessories",
    indexCode: "05",
    name: "Safety Accessories",
    shortName: "Safety Accessories",
    summary:
      "Industrial personal protective equipment including helmets, eyewear, gloves, welding shields, and site safety gear.",
    dispatchModel: "Bulk workforce & plant store stock",
    supplyScope: [
      "Head, eye & respiratory protection",
      "Industrial leather & chemical gloves",
      "Welding helmets & site safety gear",
    ],
    typicalItems: [
      "Industrial Safety Helmets (Ratchet & Pin)",
      "Impact-Resistant Safety Goggles & Visors",
      "Leather, Nitrile & Cut-Resistant Gloves",
      "Welding Face Shields & Helmets",
      "Particulate Masks, Ear Muffs & Safety Vests",
    ],
    image: "/images/gallery/safety-ppe.jpg",
    imageAlt:
      "Industrial safety helmets, protective eyewear, work gloves, and welding face shield",
    iconName: "HardHat",
  },
  {
    slug: "abrasives-and-fasteners",
    indexCode: "06",
    name: "Abrasives & Fasteners",
    shortName: "Abrasives & Fasteners",
    summary:
      "Reinforced cutting discs, grinding wheels, coated abrasives, and high-tensile or stainless fasteners.",
    dispatchModel: "High-volume box & pallet dispatch",
    supplyScope: [
      "Cut-off wheels, grinding & flap discs",
      "Coated abrasive belts, rolls & sheets",
      "High-tensile & SS304/316 fasteners",
    ],
    typicalItems: [
      "Reinforced Cut-Off Wheels & Grinding Discs",
      "Zirconia & Aluminium Oxide Flap Discs",
      "Emery Cloth Rolls, Belts & Sanding Sheets",
      "High-Tensile Hex Bolts, Allen Screws & Nuts",
      "Stainless Steel Fasteners, Washers & Anchors",
    ],
    image: "/images/gallery/hardware-fasteners.jpg",
    imageAlt:
      "Industrial fasteners and precision metal hardware laid out in geometric rows",
    iconName: "Disc3",
  },
  {
    slug: "power-tools",
    indexCode: "07",
    name: "Power Tools",
    shortName: "Power Tools",
    summary:
      "Heavy-duty electric and cordless drills, angle grinders, rotary hammers, and industrial jobsite tools.",
    dispatchModel: "Ready stock with consumable pairing",
    supplyScope: [
      "Angle grinders & metal cut-off tools",
      "Rotary hammers & impact drills",
      "Cordless drivers, blowers & heat guns",
    ],
    typicalItems: [
      "Industrial Angle Grinders (4-inch to 9-inch)",
      "Cordless & Corded Rotary Hammer Drills",
      "Impact Wrenches & Heavy-Duty Screwdrivers",
      "Marble Cutters, Die Grinders & Sanders",
      "Industrial Air Blowers & Heat Guns",
    ],
    image: "/images/gallery/machinery-cutting-tools.jpg",
    imageAlt:
      "Heavy-duty cordless power drill alongside carbide tooling and abrasive wheels",
    iconName: "Drill",
  },
];

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return productCategories.find((category) => category.slug === slug);
}
