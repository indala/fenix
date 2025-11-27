"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Role } from "./navigation";
import { navigation } from "./navigation";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function Sidebar({ role }: { role: Role }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const items = navigation[role];

  return (
    <aside
      className={cn(
        "h-full border-r bg-white dark:bg-neutral-900 transition-all hidden md:block",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Sidebar Header */}
      <div className="p-4 flex items-center justify-between border-b">
        {!collapsed && (
          <span className="text-lg font-semibold capitalize">{role} Panel</span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-sm text-neutral-600"
        >
          {collapsed ? "→" : "←"}
        </button>
      </div>

      {/* Nav Items */}
      <nav className="p-2 space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition",
                active
                  ? "bg-blue-600 text-white"
                  : "text-neutral-700 hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-neutral-800"
              )}
            >
              <Icon size={20} />
              {!collapsed && <span>{item.title}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
