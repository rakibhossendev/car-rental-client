import type { LucideIcon } from "lucide-react";
import {
  CarFront,
  Truck,
  Sparkles,
  Zap,
  Car,
  Users,
} from "lucide-react";

export type CategoryConfig = {
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
};

export const homeCategories: CategoryConfig[] = [
  {
    label: "Sedan",
    value: "Sedan",
    description: "Comfortable daily commuters & business rides",
    icon: Car,
  },
  {
    label: "SUV",
    value: "SUV",
    description: "Spacious family & all-terrain vehicles",
    icon: CarFront,
  },
  {
    label: "Luxury",
    value: "Luxury",
    description: "Executive & premium chauffeur-grade cars",
    icon: Sparkles,
  },
  {
    label: "Electric / Hybrid",
    value: "Electric / Hybrid",
    description: "Eco-friendly EVs & fuel-saving hybrids",
    icon: Zap,
  },
  {
    label: "Van / MPV",
    value: "Van / MPV",
    description: "Multi-passenger vans for group travel",
    icon: Users,
  },
  {
    label: "Pickup / Truck",
    value: "Pickup / Truck",
    description: "Utility pickups & heavy-duty transport",
    icon: Truck,
  },
];
