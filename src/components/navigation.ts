// navigation.ts
import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  CreditCard,
  Settings,
  PackageSearch,
  Film,
  LibraryBig
} from "lucide-react";

export type Role = "admin" | "reseller";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

export const navigation: Record<Role, NavItem[]> = {
  admin: [
    { title: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
    { title: "Users", href: "/dashboard/admin/users", icon: Users },
    { title: "Resellers", href: "/dashboard/admin/resellers", icon: ShoppingCart },
    { title: "Credits", href: "/dashboard/admin/credits", icon: CreditCard },
    { title: "Content", href: "/dashboard/admin/content", icon: Film },
    { title: "Library", href: "/dashboard/admin/library", icon: LibraryBig },
    { title: "Settings", href: "/dashboard/admin/settings", icon: Settings }
  ],

  reseller: [
    { title: "Dashboard", href: "/dashboard/reseller", icon: LayoutDashboard },
    { title: "My Customers", href: "/dashboard/reseller/customers", icon: Users },
    { title: "Search Plans", href: "/dashboard/reseller/plans", icon: PackageSearch },
    { title: "My Credits", href: "/dashboard/reseller/credits", icon: CreditCard },
    { title: "Settings", href: "/dashboard/reseller/settings", icon: Settings }
  ]
};
