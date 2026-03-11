"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import ShopCard from "@/components/ShopCard";
import MarketAnalysisView from "@/components/MarketAnalysisView";
import { getSellerShops, getMarketAnalysis } from "@/services/market";
import type { MarketAnalysis } from "@/services/market";
import type { Shop } from "@/data/shops";

export default function SellerProceedPage() {
  const router = useRouter();
  const [sellerEmail, setSellerEmail] = useState<string | null>(null);
  const [myShops, setMyShops] = useState<Shop[]>([]);
  const [marketAnalysis, setMarketAnalysis] = useState<MarketAnalysis | null>(null);
  const [showingAnalysis, setShowingAnalysis] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("bizmap_user");
        const user = stored ? JSON.parse(stored) : null;
        if (user?.role !== "seller") {
          const dest = user?.role === "admin" ? "/dashboard" : "/entrepreneur/analyze";
          router.replace(dest);
        }
        setSellerEmail(user?.email || null);
        const shops = getSellerShops(user?.email);
        setMyShops(shops);
      } catch {
        router.replace("/login");
      }
    }
    setLoading(false);
  }, [router]);

  const handleAddShop = () => {
    const analysis = getMarketAnalysis();
    setMarketAnalysis(analysis);
    setShowingAnalysis(true);
  };

  const handleProceedToCreate = () => {
    router.push("/add-shop");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Sidebar />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Seller Dashboard</h1>
            <p className="mt-1 text-slate-600">
              Manage your shops and discover new opportunities.
            </p>
          </div>

          {/* Show market analysis if user clicked "Add Shop" */}
          {showingAnalysis && marketAnalysis && (
            <div className="mb-8 rounded-xl border border-primary-200 bg-primary-50 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                Market Analysis for Your New Shop
              </h2>
              <MarketAnalysisView
                analysis={marketAnalysis}
                onProceed={handleProceedToCreate}
              />
            </div>
          )}

          {/* My Current Shops Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">My Current Shops</h2>
              <button
                onClick={handleAddShop}
                className="rounded-lg bg-primary-500 px-4 py-2 text-white font-semibold shadow hover:bg-primary-600 transition"
              >
                + Add New Shop
              </button>
            </div>

            {myShops.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myShops.map((shop) => (
                  <ShopCard key={shop.id} shop={shop} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                <p className="text-slate-600 mb-4">
                  You haven&apos;t added any shops yet.
                </p>
                <button
                  onClick={handleAddShop}
                  className="inline-block rounded-lg bg-primary-500 px-6 py-2 text-white font-semibold shadow hover:bg-primary-600 transition"
                >
                  Add Your First Shop
                </button>
              </div>
            )}
          </div>

          {/* AI Suggested Opportunities */}
          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              AI Suggested Shop Opportunities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  title: "High Demand Retail",
                  description: "Electronics and accessories in tech hubs",
                  opportunity: "Very High",
                  color: "emerald",
                },
                {
                  title: "Food & Beverage",
                  description: "Cloud kitchens near residential areas",
                  opportunity: "High",
                  color: "blue",
                },
                {
                  title: "Services Hub",
                  description: "Salon, spa and wellness centers",
                  opportunity: "High",
                  color: "violet",
                },
              ].map((opp, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition`}
                >
                  <h3 className="font-semibold text-slate-900 mb-2">
                    {opp.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3">
                    {opp.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">Opportunity:</span>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-semibold text-white bg-${opp.color}-500`}
                    >
                      {opp.opportunity}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}