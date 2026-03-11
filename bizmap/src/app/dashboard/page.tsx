"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import ShopCard from "@/components/ShopCard";
import RevenueChart from "@/components/RevenueChart";
import { useShops } from "@/context/ShopsContext";
import { getRevenueData } from "@/services/api";

export default function DashboardPage() {
  const router = useRouter();
  const [revenueData, setRevenueData] = useState<Awaited<ReturnType<typeof getRevenueData>>>([]);

  // redirect non-admin users away from the generic dashboard
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("bizmap_user");
      if (stored) {
        try {
          const { role } = JSON.parse(stored) as { role: string };
          if (role && role !== "admin") {
            const dest = role === "entrepreneur" ? "/entrepreneur/analyze" : "/seller/proceed";
            router.replace(dest);
          }
        } catch {
          // ignore parse errors
        }
      }
    }
  }, [router]);

  useEffect(() => {
    getRevenueData().then(setRevenueData);
  }, []);

  const { shops: shopsList } = useShops();

  const totalShops = shopsList.length;
  const totalOpportunities = shopsList.filter((s) => s.infrastructure_score >= 80).length;
  const recommendedLocations = shopsList.filter((s) => s.competition_score < 50).length;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Sidebar />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
            <p className="mt-1 text-slate-600">
              Welcome back! Here&apos;s your business intelligence overview.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100">
                  <span className="text-2xl">🏪</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Shops</p>
                  <p className="text-2xl font-bold text-slate-900">{totalShops}</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100">
                  <span className="text-2xl">💡</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Business Opportunities</p>
                  <p className="text-2xl font-bold text-slate-900">{totalOpportunities}</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-100">
                  <span className="text-2xl">📍</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Recommended Locations</p>
                  <p className="text-2xl font-bold text-slate-900">{recommendedLocations}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <RevenueChart data={revenueData} title="Predicted Business Revenue" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Featured Shops</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {shopsList.slice(0, 6).map((shop) => (
                <ShopCard key={shop.id} shop={shop} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
