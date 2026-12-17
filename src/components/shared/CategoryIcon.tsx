import {
  Cog,
  Disc3,
  Drill,
  FileCheck2,
  Flame,
  HardHat,
  Scissors,
} from "lucide-react";
import type { ProductCategory } from "@/types/product";

const ICON_MAP = {
  FileCheck2,
  Cog,
  Flame,
  Scissors,
  HardHat,
  Disc3,
  Drill,
} as const;

interface CategoryIconProps {
  name: ProductCategory["iconName"];
  className?: string;
}

export function CategoryIcon({
  name,
  className = "h-5 w-5",
}: CategoryIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
