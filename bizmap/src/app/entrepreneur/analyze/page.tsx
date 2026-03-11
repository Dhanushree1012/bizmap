"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import ShopCard from "@/components/ShopCard";
import RevenueChart from "@/components/RevenueChart";
import SimulationTable from "@/components/SimulationTable";
import { useShops } from "@/context/ShopsContext";
import { getRevenueData, getSimulationData } from "@/services/api";

export default function EntrepreneurAnalyzePage() {
  const { shops: shopsList } = useShops();
  const router = useRouter();

  const totalShops = shopsList.length;
  const totalOpportunities = shopsList.filter((s) => s.infrastructure_score >= 80).length;
  const recommendedLocations = shopsList.filter((s) => s.competition_score < 50).length;

  const [revenueData, setRevenueData] = useState<Awaited<ReturnType<typeof getRevenueData>>>([]);
  const [simulationData, setSimulationData] = useState<Awaited<ReturnType<typeof getSimulationData>>>([]);

  useEffect(() => {
    getRevenueData().then(setRevenueData);
    getSimulationData().then(setSimulationData);
    // ensure user is entrepreneur
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("bizmap_user");
        const user = stored ? JSON.parse(stored) : null;
        if (user?.role !== "entrepreneur") {
          // redirect others away - admins may go to dashboard, sellers to their page
          const dest = user?.role === "admin" ? "/dashboard" : "/seller/proceed";
          router.replace(dest);
        }
      } catch {
        router.replace("/login");
      }
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Sidebar />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Entrepreneur Analysis</h1>
            <p className="mt-1 text-slate-600">
              Explore potential locations, revenue forecasts and simulated
              business ideas tailored for you.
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

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Simulated Ideas</h2>
            <SimulationTable data={simulationData} />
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