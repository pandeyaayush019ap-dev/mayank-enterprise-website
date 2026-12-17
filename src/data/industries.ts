import type { IndustrySector } from "@/types/product";

export const industries: IndustrySector[] = [
  {
    id: "manufacturing",
    indexCode: "01",
    name: "Manufacturing",
    tagline: "Continuous line uptime & MRO readiness",
    description:
      "Supporting assembly lines, production floors, and plant maintenance teams with ready-stock hardware, cutting tools, fasteners, and scheduled consumables.",
    typicalSupplyFocus: [
      "Preventive maintenance hardware & bearings",
      "Cutting tools & abrasives replenishment",
      "Recurring monthly contract supply",
    ],
    relevantCategories: [
      "contract-supply",
      "industrial-hardware",
      "machineries-and-cutting-tools",
      "abrasives-and-fasteners",
    ],
    image: "/images/gallery/warehouse-operations.jpg",
    imageAlt: "Organized industrial supply warehouse supporting manufacturing plants",
  },
  {
    id: "construction",
    indexCode: "02",
    name: "Construction",
    tagline: "Jobsite tools, anchors & safety compliance",
    description:
      "Equipping civil contractors and structural erection crews with heavy-duty power tools, anchor fasteners, welding consumables, and site PPE.",
    typicalSupplyFocus: [
      "Heavy-duty drills, grinders & cutters",
      "Safety helmets, gloves & eyewear",
      "Bulk fasteners & structural consumables",
    ],
    relevantCategories: [
      "power-tools",
      "safety-accessories",
      "abrasives-and-fasteners",
      "welding-consumables",
    ],
    image: "/images/gallery/safety-ppe.jpg",
    imageAlt: "Safety helmets, goggles, and protective work gloves for construction crews",
  },
  {
    id: "engineering",
    indexCode: "03",
    name: "Engineering",
    tagline: "Precision tooling & fabrication consumables",
    description:
      "Delivering CNC cutting tooling, welding wires, abrasives, and mechanical hardware for engineering workshops, machine shops, and heavy fabricators.",
    typicalSupplyFocus: [
      "Carbide & HSS machining tools",
      "MIG / TIG welding wires & electrodes",
      "Grinding wheels & surface abrasives",
    ],
    relevantCategories: [
      "machineries-and-cutting-tools",
      "welding-consumables",
      "abrasives-and-fasteners",
      "industrial-hardware",
    ],
    image: "/images/gallery/welding-fabrication.jpg",
    imageAlt: "Precision steel welding and engineering fabrication workshop",
  },
  {
    id: "chemical-and-pharma",
    indexCode: "04",
    name: "Chemical & Pharma",
    tagline: "Corrosion-resistant hardware & plant PPE",
    description:
      "Serving process industries across Vapi GIDC and surrounding industrial estates with stainless steel fasteners, process fittings, and protective safety gear.",
    typicalSupplyFocus: [
      "Stainless steel fasteners & fittings",
      "Chemical-handling PPE & eyewear",
      "Scheduled plant turnaround supply",
    ],
    relevantCategories: [
      "industrial-hardware",
      "safety-accessories",
      "contract-supply",
      "abrasives-and-fasteners",
    ],
    image: "/images/gallery/hardware-fasteners.jpg",
    imageAlt: "Stainless steel fasteners, brass valves, and process-grade hardware",
  },
  {
    id: "textiles",
    indexCode: "05",
    name: "Textiles",
    tagline: "Reliable spares, tools & mill maintenance supply",
    description:
      "Supporting spinning, weaving, and textile processing mills with mechanical maintenance hardware, power tools, and reliable GST-invoiced replenishment.",
    typicalSupplyFocus: [
      "Bearings & mechanical spares",
      "Workshop maintenance power tools",
      "On-time GIDC mill delivery",
    ],
    relevantCategories: [
      "industrial-hardware",
      "power-tools",
      "contract-supply",
      "safety-accessories",
    ],
    image: "/images/gallery/machinery-cutting-tools.jpg",
    imageAlt: "Industrial power tools and precision maintenance equipment",
  },
  {
    id: "infrastructure",
    indexCode: "06",
    name: "Infrastructure",
    tagline: "Bulk-lot fulfillment for large-scale execution",
    description:
      "Backing utility, EPC, and industrial infrastructure contractors with consolidated bulk dispatches, welding consumables, and dependable field hardware.",
    typicalSupplyFocus: [
      "Bulk welding electrodes & cutting discs",
      "High-tensile structural fasteners",
      "Site safety & power tool packages",
    ],
    relevantCategories: [
      "contract-supply",
      "welding-consumables",
      "power-tools",
      "abrasives-and-fasteners",
    ],
    image: "/images/gallery/warehouse-operations.jpg",
    imageAlt: "High-capacity industrial racking staged for infrastructure project supply",
  },
];
