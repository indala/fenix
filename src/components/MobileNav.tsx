"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Role } from "./navigation";
import { navigation } from "./navigation";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  role: Role;
}

export default function MobileNav({ role }: MobileNavProps) {
  const pathname = usePathname();
  const items = navigation[role];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-neutral-900 border-t shadow-md md:hidden">
      <ul className="flex justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center py-2 text-sm transition",
                  active
                    ? "text-blue-600"
                    : "text-neutral-700 dark:text-neutral-300"
                )}
              >
                <Icon size={24} />
                <span className="mt-1">{item.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
