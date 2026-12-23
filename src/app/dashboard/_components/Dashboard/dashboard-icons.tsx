import {
  LayoutDashboard,
  ClipboardList,
  Heart,
  User,
  PlusCircle,
  CarFront,
  Users,
  CreditCard,
} from "lucide-react";

const iconMap = {
  LayoutDashboard,
  ClipboardList,
  Heart,
  User,
  PlusCircle,
  CarFront,
  Users,
  CreditCard,
};

export function getDashboardIcon(name: string) {
  return iconMap[name as keyof typeof iconMap] ?? LayoutDashboard;
}
