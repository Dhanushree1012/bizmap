"use client";

export const dynamic = "force-dynamic";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { getShops, getShopsNearLocation, calculateDistance } from "@/lib/database";
import type { Shop } from "@/lib/supabase";

interface ShopWithDistance extends Shop {
  distance?: number;
}

export default function EntrepreneurShopExplorer() {
  const router = useRouter();
  const [shops, setShops] = useState<ShopWithDistance[]>([]);
  const [filteredShops, setFilteredShops] = useState<ShopWithDistance[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedShop, setSelectedShop] = useState<ShopWithDistance | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"distance" | "rent" | "infrastructure">("distance");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("bizmap_user");
      if (!stored) {
        router.replace("/login");
        return;
      }
      try {
        const user = JSON.parse(stored);
        if (user?.role !== "entrepreneur") {
          router.replace("/seller/proceed");
        }
      } catch {
        router.replace("/login");
      }
    }

    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          // Default to Bangalore if location access denied
          setUserLocation({ lat: 12.9716, lng: 77.5946 });
        }
      );
    }
  }, [router]);

  useEffect(() => {
    loadShops();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userLocation]);

  useEffect(() => {
    let filtered = shops;

    // Filter by category
    if (filterCategory !== "all") {
      filtered = filtered.filter((s) => s.category === filterCategory);
    }

    // Sort
    if (sortBy === "distance") {
      filtered.sort((a, b) => (a.distance || 0) - (b.distance || 0));
    } else if (sortBy === "rent") {
      filtered.sort((a, b) => a.rent - b.rent);
    } else if (sortBy === "infrastructure") {
      filtered.sort((a, b) => b.infrastructure_score - a.infrastructure_score);
    }

    setFilteredShops(filtered);
  }, [shops, filterCategory, sortBy]);

  const loadShops = async () => {
    try {
      const data = await getShops();
      const shopsWithDistance = data.map((shop) => {
        const dist =
          userLocation &&
          calculateDistance(
            userLocation.lat,
            userLocation.lng,
            shop.latitude,
            shop.longitude
          );
        return {
          ...shop,
          distance: dist || undefined,
        };
      });
      setShops(shopsWithDistance);
    } catch (error) {
      console.error("Error loading shops:", error);
    } finally {
      setLoading(false);
    }
  };

  const categories = Array.from(new Set(shops.map((s) => s.category))).filter(Boolean);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Sidebar />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Shop Explorer</h1>
            <p className="mt-2 text-slate-600">
              Discover entrepreneurial opportunities and analyze shops in your area.
            </p>
          </div>

          {/* Controls */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Category
              </label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
              >
                <option value="distance">Distance</option>
                <option value="rent">Rent (Low to High)</option>
                <option value="infrastructure">Infrastructure Score</option>
              </select>
            </div>
            <div className="flex items-end">
              <div className="text-sm font-medium text-slate-600">
                {filteredShops.length} shop{filteredShops.length !== 1 ? "s" : ""} found
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-96">
              <p className="text-slate-500">Loading shops...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Shop List */}
              <div className="lg:col-span-2 space-y-4">
                {filteredShops.length === 0 ? (
                  <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                    <p className="text-slate-600">No shops found matching your criteria.</p>
                  </div>
                ) : (
                  filteredShops.map((shop) => (
                    <div
                      key={shop.id}
                      onClick={() => setSelectedShop(shop)}
                      className={`rounded-lg border-2 p-4 cursor-pointer transition ${
                        selectedShop?.id === shop.id
                          ? "border-primary-500 bg-primary-50"
                          : "border-slate-200 bg-white hover:border-primary-300"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-slate-900">{shop.name}</h3>
                          <p className="text-sm text-slate-500">{shop.location}</p>
                        </div>
                        {shop.distance && (
                          <div className="text-right">
                            <p className="font-semibold text-primary-600">
                              {shop.distance.toFixed(1)} km
                            </p>
                            <p className="text-xs text-slate-500">away</p>
                          </div>
                        )}
                      </div>
                      <div className="grid grid-cols-4 gap-3 text-xs">
                        <div>
                          <p className="text-slate-500">Rent</p>
                          <p className="font-semibold text-slate-900">
                            ₹{shop.rent.toLocaleString("en-IN")}/mo
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-500">Size</p>
                          <p className="font-semibold text-slate-900">{shop.size} sqft</p>
                        </div>
                        <div>
                          <p className="text-slate-500">Infrastructure</p>
                          <p className="font-semibold text-emerald-600">
                            {shop.infrastructure_score}%
                          </p>
                        </div>
                        <div>
                          <p className="text-slate-500">Competition</p>
                          <p className="font-semibold text-amber-600">
                            {shop.competition_score}%
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Detail View */}
              {selectedShop && (
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm h-fit sticky top-20">
                  <h2 className="text-xl font-bold text-slate-900 mb-4">{selectedShop.name}</h2>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-slate-500 uppercase">Location</p>
                      <p className="font-semibold text-slate-900">{selectedShop.location}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-slate-500">Monthly Rent</p>
                        <p className="font-bold text-lg text-slate-900">
                          ₹{selectedShop.rent.toLocaleString("en-IN")}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Area</p>
                        <p className="font-bold text-lg text-slate-900">
                          {selectedShop.size} sqft
                        </p>
                      </div>
                    </div>
                    {selectedShop.distance && (
                      <div>
                        <p className="text-xs text-slate-500">Distance from you</p>
                        <p className="font-bold text-lg text-primary-600">
                          {selectedShop.distance.toFixed(1)} km
                        </p>
                      </div>
                    )}
                    <button
                      onClick={() => router.push(`/shop-details/${selectedShop.id}`)}
                      className="w-full mt-6 rounded-lg bg-primary-500 px-4 py-2 font-semibold text-white shadow hover:bg-primary-600 transition"
                    >
                      View Full Details & Analysis
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
