"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/map", label: "Map Explorer", icon: "🗺️" },
  { href: "/simulation", label: "Business Simulation", icon: "📈" },
  { href: "/profile", label: "Profile", icon: "👤" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("bizmap_user");
        const user = stored ? JSON.parse(stored) : null;
        setUserRole(user?.role ?? null);
      } catch {
        setUserRole(null);
      }
    }
  }, [pathname]);

  const isSeller = userRole === "seller";

  return (
    <aside className="fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 border-r border-slate-200 bg-white">
      <nav className="flex flex-col gap-1 p-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                isActive
                  ? "bg-primary-50 text-primary-700 border border-primary-100"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
        {isSeller && (
          <Link
            href="/add-shop"
            className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
              pathname === "/add-shop"
                ? "bg-primary-50 text-primary-700 border border-primary-100"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <span className="text-lg">➕</span>
            Add Shop
          </Link>
        )}
      </nav>
      <div className="absolute bottom-0 left-0 right-0 border-t border-slate-200 p-4">
        <div className="rounded-lg bg-gradient-to-br from-primary-50 to-accent-50 p-4">
          <p className="text-xs font-medium text-slate-600">AI Insights</p>
          <p className="mt-1 text-sm text-slate-800">
            12 new opportunities this week
          </p>
        </div>
      </div>
    </aside>
  );
}
