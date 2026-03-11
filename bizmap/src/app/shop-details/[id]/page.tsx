"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import RecommendationCard from "@/components/RecommendationCard";
import { useShops } from "@/context/ShopsContext";
import type { Shop } from "@/data/shops";

function getQuickRecommendation(shop: Shop): string {
  if (shop.infrastructure_score >= 90 && shop.competition_score < 60) {
    return "High potential – Strong infrastructure, low competition";
  }
  if (shop.infrastructure_score >= 80 && shop.competition_score < 70) {
    return "Good opportunity – Favorable market conditions";
  }
  if (shop.infrastructure_score >= 70) {
    return "Moderate – Consider location-specific factors";
  }
  return "Review carefully – Evaluate competition and infrastructure";
}

function getPredictedRevenue(shop: Shop): number {
  const baseMultiplier = 2.5 + (shop.infrastructure_score / 100) - (shop.competition_score / 200);
  return Math.round(shop.rent * baseMultiplier);
}

export default function ShopDetailsPage() {
  const params = useParams();
  const { getShopById } = useShops();
  const shop = useMemo(() => {
    if (params.id && typeof params.id === "string") {
      return getShopById(params.id);
    }
    return null;
  }, [params.id, getShopById]);

  if (!shop) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600">Shop not found</p>
          <Link href="/map" className="mt-4 inline-block text-primary-600 hover:text-primary-700">
            ← Back to Map Explorer
          </Link>
        </div>
      </div>
    );
  }

  const predictedRevenue = getPredictedRevenue(shop);
  const successProbability = Math.min(
    95,
    Math.round(shop.infrastructure_score * 0.6 + (100 - shop.competition_score) * 0.4)
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Sidebar />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8">
          <Link
            href="/map"
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary-600 mb-6"
          >
            ← Back to Map Explorer
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h1 className="text-2xl font-bold text-slate-900">{shop.name}</h1>
                <p className="mt-1 text-slate-600">{shop.location}</p>

                <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <p className="text-sm text-slate-500">Location</p>
                    <p className="font-semibold text-slate-900">{shop.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Rent</p>
                    <p className="font-semibold text-slate-900">
                      ₹{shop.rent.toLocaleString("en-IN")}/mo
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Size</p>
                    <p className="font-semibold text-slate-900">{shop.size} sqft</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Infrastructure Score</p>
                    <p className="font-semibold text-emerald-600">
                      {shop.infrastructure_score}%
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Competition Score</p>
                    <p className="font-semibold text-amber-600">
                      {shop.competition_score}%
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">
                  AI Recommendation
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <RecommendationCard
                    title="Recommended Business Type"
                    value="Café & Bakery"
                    icon="🏪"
                    variant="info"
                  />
                  <RecommendationCard
                    title="Predicted Revenue"
                    value={`₹${predictedRevenue.toLocaleString("en-IN")}/mo`}
                    icon="💰"
                    variant="success"
                  />
                  <RecommendationCard
                    title="Success Probability"
                    value={`${successProbability}%`}
                    icon="📈"
                    variant="default"
                  />
                </div>
                <div className="mt-4 p-4 rounded-lg bg-primary-50 border border-primary-100">
                  <p className="text-sm font-medium text-primary-800">Quick recommendation</p>
                  <p className="text-sm text-primary-700 mt-1">
                    {getQuickRecommendation(shop)}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sticky top-24">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">
                  Owner Information
                </h2>
                {shop.owner_name ? (
                  <>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-slate-500">Name</p>
                        <p className="font-medium text-slate-900">{shop.owner_name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Phone</p>
                        <p className="font-medium text-slate-900">{shop.owner_phone}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Email</p>
                        <p className="font-medium text-slate-900">{shop.owner_email}</p>
                      </div>
                    </div>
                    <a
                      href={`mailto:${shop.owner_email}`}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary-500 px-4 py-3 font-semibold text-white transition-colors hover:bg-primary-600"
                    >
                      Contact Owner
                    </a>
                  </>
                ) : (
                  <p className="text-slate-500 text-sm">
                    Owner contact details not available. Visit the location for inquiries.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
