export type CategorySlug =
  | "contract-supply"
  | "industrial-hardware"
  | "welding-consumables"
  | "machineries-and-cutting-tools"
  | "safety-accessories"
  | "abrasives-and-fasteners"
  | "power-tools";

export interface ProductCategory {
  slug: CategorySlug;
  indexCode: string;
  name: string;
  shortName: string;
  summary: string;
  dispatchModel: string;
  supplyScope: string[];
  typicalItems: string[];
  image: string;
  imageAlt: string;
  iconName:
    | "FileCheck2"
    | "Cog"
    | "Flame"
    | "Scissors"
    | "HardHat"
    | "Disc3"
    | "Drill";
}

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categorySlug: CategorySlug;
  categoryName: string;
  subGroup: string;
  shortDescription: string;
  applications: string[];
  supplyUnit: string;
  image: string;
  imageAlt: string;
  verifiedSpecs?: ProductSpecItem[];
  inquiryReference: string;
}

export interface IndustrySector {
  id: string;
  indexCode: string;
  name: string;
  tagline: string;
  description: string;
  typicalSupplyFocus: string[];
  relevantCategories: CategorySlug[];
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  indexCode: string;
  title: string;
  category:
    | "Warehouse Operations"
    | "Industrial Supply"
    | "Machinery & Equipment"
    | "Safety & Gear"
    | "Company Reference";
  caption: string;
  image: string;
  imageAlt: string;
  isSuppliedAsset: boolean;
}
