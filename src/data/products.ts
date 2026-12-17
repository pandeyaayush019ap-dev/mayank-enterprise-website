import type { Product } from "@/types/product";

/**
 * Structured product lines across Mayank Enterprise's seven core verticals.
 * Pricing, specific brand dealerships, and exact SKU dimensions are intentionally
 * omitted until verified directly with the procurement team on enquiry.
 */
export const products: Product[] = [
  // 01. CONTRACT SUPPLY
  {
    id: "cs-annual-mro",
    slug: "annual-mro-rate-contracts",
    name: "Annual MRO & Consumables Rate Contracts",
    categorySlug: "contract-supply",
    categoryName: "Contract Supply",
    subGroup: "Scheduled Plant Supply",
    shortDescription:
      "Consolidated recurring supply of fasteners, abrasives, welding consumables, and PPE aligned to monthly factory POs.",
    applications: [
      "Manufacturing plant stores",
      "Preventive maintenance schedules",
      "Multi-department GIDC units",
    ],
    supplyUnit: "Monthly / Quarterly PO",
    image: "/images/gallery/warehouse-operations.jpg",
    imageAlt: "Warehouse pallet racking staged for scheduled contract dispatch",
    inquiryReference: "CAT-CS-01",
  },
  {
    id: "cs-shutdown-kits",
    slug: "plant-shutdown-and-turnaround-kits",
    name: "Plant Shutdown & Turnaround Supply Kits",
    categorySlug: "contract-supply",
    categoryName: "Contract Supply",
    subGroup: "Turnaround Logistics",
    shortDescription:
      "Pre-staged bulk lots of safety accessories, grinding discs, welding electrodes, and hardware for scheduled plant maintenance.",
    applications: [
      "Chemical & pharma turnarounds",
      "Boiler & piping overhauls",
      "Rapid contractor mobilization",
    ],
    supplyUnit: "Consolidated Lot",
    image: "/images/gallery/warehouse-operations.jpg",
    imageAlt: "Bulk industrial inventory staged for turnaround dispatch",
    inquiryReference: "CAT-CS-02",
  },
  {
    id: "cs-contractor-mobilisation",
    slug: "contractor-site-mobilisation-packages",
    name: "Contractor Site Mobilisation Packages",
    categorySlug: "contract-supply",
    categoryName: "Contract Supply",
    subGroup: "Project Procurement",
    shortDescription:
      "Single-invoice GST packages combining power tools, extension hardware, anchors, and workforce PPE for new site starts.",
    applications: [
      "Civil & structural contractors",
      "EPC project sites",
      "Industrial shed erection",
    ],
    supplyUnit: "Project Package",
    image: "/images/gallery/safety-ppe.jpg",
    imageAlt: "Site safety PPE and hardware packaged for contractor mobilization",
    inquiryReference: "CAT-CS-03",
  },

  // 02. INDUSTRIAL HARDWARE
  {
    id: "ih-industrial-valves",
    slug: "industrial-ball-gate-and-check-valves",
    name: "Industrial Ball, Gate & Check Valves",
    categorySlug: "industrial-hardware",
    categoryName: "Industrial Hardware",
    subGroup: "Fluid & Utility Control",
    shortDescription:
      "Brass, cast steel, and stainless steel isolation and non-return valves for plant utility lines, steam, air, and process piping.",
    applications: [
      "Utility & compressed air lines",
      "Chemical & pharma process piping",
      "Water & cooling circuits",
    ],
    supplyUnit: "Unit / Box Lot",
    image: "/images/gallery/hardware-fasteners.jpg",
    imageAlt: "Machined brass valves and stainless steel fittings",
    inquiryReference: "CAT-IH-01",
  },
  {
    id: "ih-flanges-fittings",
    slug: "pipe-flanges-unions-and-couplings",
    name: "Pipe Flanges, Unions & Mechanical Couplings",
    categorySlug: "industrial-hardware",
    categoryName: "Industrial Hardware",
    subGroup: "Piping Hardware",
    shortDescription:
      "Threaded and weld-neck flanges, reducers, elbows, and hydraulic/pneumatic couplings for industrial plant piping.",
    applications: [
      "Plant engineering & piping",
      "Pump & compressor hookups",
      "Maintenance line repairs",
    ],
    supplyUnit: "Piece / Bulk Lot",
    image: "/images/gallery/hardware-fasteners.jpg",
    imageAlt: "Industrial pipe fittings, couplings, and metal hardware",
    inquiryReference: "CAT-IH-02",
  },
  {
    id: "ih-bearings-transmission",
    slug: "deep-groove-ball-and-roller-bearings",
    name: "Deep Groove Ball & Taper Roller Bearings",
    categorySlug: "industrial-hardware",
    categoryName: "Industrial Hardware",
    subGroup: "Motion & Transmission",
    shortDescription:
      "Sealed and open industrial bearings, pillow blocks, and shaft sleeves engineered for continuous rotating equipment.",
    applications: [
      "Electric motors & blowers",
      "Conveyor & packaging lines",
      "Textile mill machinery",
    ],
    supplyUnit: "Piece / Box",
    image: "/images/gallery/hardware-fasteners.jpg",
    imageAlt: "Precision chrome ball bearings and machined hardware",
    inquiryReference: "CAT-IH-03",
  },
  {
    id: "ih-clamps-lubrication",
    slug: "heavy-duty-clamps-brackets-and-lubrication",
    name: "Pipe Clamps, Structural Brackets & Lubrication Hardware",
    categorySlug: "industrial-hardware",
    categoryName: "Industrial Hardware",
    subGroup: "Maintenance Hardware",
    shortDescription:
      "U-bolts, heavy pipe clamps, industrial latches, oilers, and grease nipples for shop-floor equipment upkeep.",
    applications: [
      "Conduit & pipe mounting",
      "Machine guarding & enclosures",
      "Routine preventive lubrication",
    ],
    supplyUnit: "Pack / Carton",
    image: "/images/gallery/hardware-fasteners.jpg",
    imageAlt: "Industrial clamps, bolts, and maintenance hardware",
    inquiryReference: "CAT-IH-04",
  },

  // 03. WELDING CONSUMABLES
  {
    id: "wc-ms-electrodes",
    slug: "mild-steel-and-low-hydrogen-electrodes",
    name: "Mild Steel & Low-Hydrogen Arc Electrodes",
    categorySlug: "welding-consumables",
    categoryName: "Welding Consumables",
    subGroup: "Stick Electrodes (SMAW)",
    shortDescription:
      "General-purpose rutile and low-hydrogen welding electrodes offering smooth arc ignition and low spatter for structural steel.",
    applications: [
      "Structural steel fabrication",
      "Heavy frame & truss welding",
      "Shop-floor maintenance repair",
    ],
    supplyUnit: "Packet / Master Case",
    image: "/images/gallery/welding-fabrication.jpg",
    imageAlt: "Industrial arc welding on structural steel assembly",
    inquiryReference: "CAT-WC-01",
  },
  {
    id: "wc-ss-electrodes",
    slug: "stainless-steel-welding-electrodes",
    name: "Stainless Steel & Alloy Welding Electrodes",
    categorySlug: "welding-consumables",
    categoryName: "Welding Consumables",
    subGroup: "Specialty Electrodes",
    shortDescription:
      "Corrosion-resistant stainless steel and dissimilar-metal electrodes suited for chemical, pharma, and process equipment.",
    applications: [
      "SS tank & vessel fabrication",
      "Chemical & food-grade piping",
      "Hardfacing & repair welding",
    ],
    supplyUnit: "Vacuum Pack / Case",
    image: "/images/gallery/welding-fabrication.jpg",
    imageAlt: "Precision stainless steel welding inside modern facility",
    inquiryReference: "CAT-WC-02",
  },
  {
    id: "wc-mig-tig-wires",
    slug: "mig-spool-wires-and-tig-filler-rods",
    name: "MIG Spool Wires & TIG Filler Rods",
    categorySlug: "welding-consumables",
    categoryName: "Welding Consumables",
    subGroup: "Continuous Wire & TIG",
    shortDescription:
      "Copper-coated mild steel MIG spools, flux-cored wires, and MS/SS TIG filler rods for high-deposition production welding.",
    applications: [
      "Production fabrication bays",
      "Sheet metal & tubular frames",
      "Precision TIG root passes",
    ],
    supplyUnit: "Spool / 5 kg Tube",
    image: "/images/gallery/welding-fabrication.jpg",
    imageAlt: "MIG welding wire operation in fabrication workshop",
    inquiryReference: "CAT-WC-03",
  },
  {
    id: "wc-holders-cables",
    slug: "electrode-holders-earth-clamps-and-torch-spares",
    name: "Electrode Holders, Earth Clamps & Torch Consumables",
    categorySlug: "welding-consumables",
    categoryName: "Welding Consumables",
    subGroup: "Welding Accessories",
    shortDescription:
      "Heavy-duty insulated electrode holders, brass earth clamps, welding cables, contact tips, gas nozzles, and regulators.",
    applications: [
      "Fabrication workstations",
      "Site welding rigs",
      "MIG/TIG torch maintenance",
    ],
    supplyUnit: "Piece / Set",
    image: "/images/gallery/welding-fabrication.jpg",
    imageAlt: "Welding station accessories and fabrication clamps",
    inquiryReference: "CAT-WC-04",
  },

  // 04. MACHINERIES & CUTTING TOOLS
  {
    id: "mc-carbide-end-mills",
    slug: "solid-carbide-end-mills-and-cutters",
    name: "Solid Carbide End Mills & Milling Cutters",
    categorySlug: "machineries-and-cutting-tools",
    categoryName: "Machineries & Cutting Tools",
    subGroup: "CNC & VMC Tooling",
    shortDescription:
      "2-flute, 4-flute, and roughing carbide end mills and slot drills designed for rigid high-speed metal removal.",
    applications: [
      "CNC & VMC machining centers",
      "Die & mould workshops",
      "Precision component manufacturing",
    ],
    supplyUnit: "Single / Box",
    image: "/images/gallery/machinery-cutting-tools.jpg",
    imageAlt: "Solid carbide end mills and precision CNC tooling",
    inquiryReference: "CAT-MC-01",
  },
  {
    id: "mc-drills-taps",
    slug: "hss-twist-drills-taps-and-reamers",
    name: "HSS Twist Drills, Machine Taps & Reamers",
    categorySlug: "machineries-and-cutting-tools",
    categoryName: "Machineries & Cutting Tools",
    subGroup: "Holemaking & Threading",
    shortDescription:
      "Parallel-shank and taper-shank HSS/cobalt drill bits, hand & machine taps, dies, and TCT hole saws.",
    applications: [
      "Engineering machine shops",
      "Structural drilling & tapping",
      "Maintenance toolrooms",
    ],
    supplyUnit: "Pack / Set",
    image: "/images/gallery/machinery-cutting-tools.jpg",
    imageAlt: "Precision rotary cutting tools arranged on brushed steel",
    inquiryReference: "CAT-MC-02",
  },
  {
    id: "mc-indexable-inserts",
    slug: "indexable-turning-and-milling-inserts",
    name: "Indexable Carbide Inserts & Tool Holders",
    categorySlug: "machineries-and-cutting-tools",
    categoryName: "Machineries & Cutting Tools",
    subGroup: "Lathe & Turning Tooling",
    shortDescription:
      "Replaceable carbide turning, boring, and parting inserts paired with external and internal tool holders.",
    applications: [
      "CNC turning & conventional lathes",
      "Batch shaft & flange machining",
      "Heavy roughing & finishing",
    ],
    supplyUnit: "Box of 10 / Holder",
    image: "/images/gallery/machinery-cutting-tools.jpg",
    imageAlt: "Machining tool holders and carbide cutting inserts",
    inquiryReference: "CAT-MC-03",
  },
  {
    id: "mc-workshop-machines",
    slug: "bench-drills-chop-saws-and-bench-grinders",
    name: "Bench Drill Presses, Chop Saws & Bench Grinders",
    categorySlug: "machineries-and-cutting-tools",
    categoryName: "Machineries & Cutting Tools",
    subGroup: "Workshop Machinery",
    shortDescription:
      "Stationary and portable workshop machinery for metal section cutting, precision drilling, and tool sharpening.",
    applications: [
      "Fabrication & assembly shops",
      "Plant maintenance bays",
      "Metal section sizing",
    ],
    supplyUnit: "Machine Unit",
    image: "/images/gallery/machinery-cutting-tools.jpg",
    imageAlt: "Industrial workshop machinery and cutting equipment",
    inquiryReference: "CAT-MC-04",
  },

  // 05. SAFETY ACCESSORIES
  {
    id: "sa-helmets-eyewear",
    slug: "industrial-safety-helmets-and-goggles",
    name: "Safety Helmets, Impact Goggles & Face Shields",
    categorySlug: "safety-accessories",
    categoryName: "Safety Accessories",
    subGroup: "Head & Eye Protection",
    shortDescription:
      "Ratchet-suspension HDPE safety helmets, anti-scratch clear/tinted goggles, and polycarbonate grinding visors.",
    applications: [
      "Construction & civil sites",
      "Manufacturing & engineering floors",
      "Chemical plant inspections",
    ],
    supplyUnit: "Piece / Bulk Carton",
    image: "/images/gallery/safety-ppe.jpg",
    imageAlt: "Safety helmets and impact-resistant protective goggles",
    inquiryReference: "CAT-SA-01",
  },
  {
    id: "sa-gloves",
    slug: "leather-nitrile-and-cut-resistant-gloves",
    name: "Leather, Chemical & Cut-Resistant Work Gloves",
    categorySlug: "safety-accessories",
    categoryName: "Safety Accessories",
    subGroup: "Hand Protection",
    shortDescription:
      "Welding gauntlet leather gloves, nitrile chemical-handling gloves, and PU/HPPE cut-resistant assembly gloves.",
    applications: [
      "Welding & hot-work zones",
      "Chemical & solvent handling",
      "Sheet metal & material handling",
    ],
    supplyUnit: "Dozen / Master Carton",
    image: "/images/gallery/safety-ppe.jpg",
    imageAlt: "Heavy-duty leather and synthetic industrial work gloves",
    inquiryReference: "CAT-SA-02",
  },
  {
    id: "sa-welding-shields",
    slug: "welding-helmets-and-respiratory-masks",
    name: "Welding Shields, Respirators & Ear Protection",
    categorySlug: "safety-accessories",
    categoryName: "Safety Accessories",
    subGroup: "Welding & Respiratory PPE",
    shortDescription:
      "Auto-darkening and fixed-shade welding helmets, dust/fume respirators, ear plugs, and earmuffs.",
    applications: [
      "Fabrication & grinding booths",
      "High-noise machinery zones",
      "Dusty & chemical environments",
    ],
    supplyUnit: "Piece / Pack",
    image: "/images/gallery/safety-ppe.jpg",
    imageAlt: "Matte charcoal welding face shield and protective gear",
    inquiryReference: "CAT-SA-03",
  },
  {
    id: "sa-vests-harnesses",
    slug: "reflective-vests-and-full-body-harnesses",
    name: "High-Visibility Vests & Fall-Arrest Harnesses",
    categorySlug: "safety-accessories",
    categoryName: "Safety Accessories",
    subGroup: "Site & Height Safety",
    shortDescription:
      "Reflective safety jackets, safety harnesses with lanyards, barricading tapes, and plant safety signage.",
    applications: [
      "Warehouse & yard logistics",
      "Elevated structural work",
      "Infrastructure & civil zones",
    ],
    supplyUnit: "Piece / Bulk Lot",
    image: "/images/gallery/safety-ppe.jpg",
    imageAlt: "Industrial workforce safety gear arranged on workbench",
    inquiryReference: "CAT-SA-04",
  },

  // 06. ABRASIVES & FASTENERS
  {
    id: "af-cutting-grinding",
    slug: "reinforced-cutoff-wheels-and-grinding-discs",
    name: "Reinforced Cut-Off Wheels & Grinding Discs",
    categorySlug: "abrasives-and-fasteners",
    categoryName: "Abrasives & Fasteners",
    subGroup: "Bonded Abrasives",
    shortDescription:
      "Thin-kerf stainless/MS cut-off wheels (4-inch to 14-inch) and depressed-center grinding wheels for fast stock removal.",
    applications: [
      "Bar, pipe & angle cutting",
      "Weld bead grinding",
      "Heavy structural fabrication",
    ],
    supplyUnit: "Box / Bulk Carton",
    image: "/images/gallery/machinery-cutting-tools.jpg",
    imageAlt: "Industrial abrasive grinding and cutting wheels",
    inquiryReference: "CAT-AF-01",
  },
  {
    id: "af-flap-coated",
    slug: "flap-discs-emery-rolls-and-sanding-belts",
    name: "Flap Discs, Emery Rolls & Coated Abrasive Belts",
    categorySlug: "abrasives-and-fasteners",
    categoryName: "Abrasives & Fasteners",
    subGroup: "Coated Abrasives",
    shortDescription:
      "Zirconia and aluminium oxide flap discs, fibre discs, emery cloth rolls, and endless sanding belts across grit ranges.",
    applications: [
      "Weld blending & surface prep",
      "Stainless steel finishing",
      "Deburring & polishing",
    ],
    supplyUnit: "Box / Roll",
    image: "/images/gallery/machinery-cutting-tools.jpg",
    imageAlt: "Abrasive finishing discs and industrial surface prep media",
    inquiryReference: "CAT-AF-02",
  },
  {
    id: "af-high-tensile-bolts",
    slug: "high-tensile-hex-bolts-and-allen-screws",
    name: "High-Tensile Hex Bolts, Allen Cap Screws & Nuts",
    categorySlug: "abrasives-and-fasteners",
    categoryName: "Abrasives & Fasteners",
    subGroup: "High-Tensile Fasteners",
    shortDescription:
      "Black-oxide and zinc-plated hex bolts, socket head cap screws, studs, nylock nuts, and spring/flat washers.",
    applications: [
      "Heavy machinery assembly",
      "Die & fixture clamping",
      "Structural steel bolting",
    ],
    supplyUnit: "Weight (kg) / Box",
    image: "/images/gallery/hardware-fasteners.jpg",
    imageAlt: "Dark oxide high-tensile fasteners and hex bolts in rows",
    inquiryReference: "CAT-AF-03",
  },
  {
    id: "af-ss-anchors",
    slug: "stainless-steel-fasteners-and-anchor-bolts",
    name: "Stainless Steel Fasteners & Anchor Bolts",
    categorySlug: "abrasives-and-fasteners",
    categoryName: "Abrasives & Fasteners",
    subGroup: "Corrosion-Resistant & Anchors",
    shortDescription:
      "SS304/SS316 bolts, threaded rods, wedge anchors, sleeve anchors, and self-drilling screws for harsh environments.",
    applications: [
      "Chemical & pharma plants",
      "Machinery foundation anchoring",
      "Outdoor & coastal structures",
    ],
    supplyUnit: "Box / Bulk Lot",
    image: "/images/gallery/hardware-fasteners.jpg",
    imageAlt: "Stainless steel hex bolts and precision anchors",
    inquiryReference: "CAT-AF-04",
  },

  // 07. POWER TOOLS
  {
    id: "pt-angle-grinders",
    slug: "industrial-angle-grinders-and-die-grinders",
    name: "Industrial Angle Grinders & Die Grinders",
    categorySlug: "power-tools",
    categoryName: "Power Tools",
    subGroup: "Grinding & Cutting Tools",
    shortDescription:
      "High-wattage 4-inch, 5-inch, 7-inch, and 9-inch angle grinders and straight die grinders built for continuous fabrication use.",
    applications: [
      "Metal cutting & weld grinding",
      "Fabrication workshops",
      "Plant maintenance jobs",
    ],
    supplyUnit: "Unit / Kit",
    image: "/images/gallery/machinery-cutting-tools.jpg",
    imageAlt: "Industrial grinding tools and abrasive wheels",
    inquiryReference: "CAT-PT-01",
  },
  {
    id: "pt-rotary-hammers",
    slug: "rotary-hammers-and-cordless-drills",
    name: "Rotary Hammer Drills & Cordless Impact Drivers",
    categorySlug: "power-tools",
    categoryName: "Power Tools",
    subGroup: "Drilling & Fastening",
    shortDescription:
      "SDS-Plus/Max rotary hammers, variable-speed electric drills, and cordless impact drivers for steel and concrete work.",
    applications: [
      "Anchor installation in concrete",
      "On-site structural fit-out",
      "Plant utility mounting",
    ],
    supplyUnit: "Unit / Carry Case",
    image: "/images/gallery/machinery-cutting-tools.jpg",
    imageAlt: "Heavy-duty cordless rotary power drill on steel table",
    inquiryReference: "CAT-PT-02",
  },
  {
    id: "pt-cutters-blowers",
    slug: "metal-cutoff-machines-blowers-and-heat-guns",
    name: "Metal Cut-Off Machines, Blowers & Heat Guns",
    categorySlug: "power-tools",
    categoryName: "Power Tools",
    subGroup: "Jobsite Utility Tools",
    shortDescription:
      "14-inch abrasive metal chop saws, marble/tile cutters, industrial dust blowers, and variable-temperature heat guns.",
    applications: [
      "Channel & pipe cutting",
      "Panel & machine dust cleaning",
      "Packaging & heat-shrink tasks",
    ],
    supplyUnit: "Unit",
    image: "/images/gallery/machinery-cutting-tools.jpg",
    imageAlt: "Industrial power tools and metalworking accessories",
    inquiryReference: "CAT-PT-03",
  },
];

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((product) => product.categorySlug === categorySlug);
}
