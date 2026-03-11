"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { useShops } from "@/context/ShopsContext";
import type { Shop } from "@/data/shops";

const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="h-full min-h-[500px] w-full rounded-xl border border-slate-200 bg-slate-100 flex items-center justify-center">
      <p className="text-slate-500">Loading map...</p>
    </div>
  ),
});

export default function MapExplorerPage() {
  const { shops } = useShops();
  const [locationFilter, setLocationFilter] = useState("");
  const [rentMin, setRentMin] = useState("");
  const [rentMax, setRentMax] = useState("");
  const [sizeMin, setSizeMin] = useState("");

  const filteredShops = useMemo(() => {
    let result = [...shops];

    if (locationFilter) {
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(locationFilter.toLowerCase()) ||
          s.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }
    if (rentMin) {
      const min = parseInt(rentMin, 10);
      if (!isNaN(min)) result = result.filter((s) => s.rent >= min);
    }
    if (rentMax) {
      const max = parseInt(rentMax, 10);
      if (!isNaN(max)) result = result.filter((s) => s.rent <= max);
    }
    if (sizeMin) {
      const min = parseInt(sizeMin, 10);
      if (!isNaN(min)) result = result.filter((s) => s.size >= min);
    }

    return result;
  }, [shops, locationFilter, rentMin, rentMax, sizeMin]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Sidebar />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 flex gap-6 h-[calc(100vh-4rem)]">
          <div className="w-72 flex-shrink-0 space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="font-semibold text-slate-900 mb-4">Filters</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Location / Name
                  </label>
                  <input
                    type="text"
                    placeholder="Search..."
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Rent Range (₹/mo)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={rentMin}
                      onChange={(e) => setRentMin(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={rentMax}
                      onChange={(e) => setRentMax(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Min Size (sqft)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 500"
                    value={sizeMin}
                    onChange={(e) => setSizeMin(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  />
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-500">
                Showing {filteredShops.length} of {shops.length} shops
              </p>
            </div>
          </div>

          <div className="flex-1 min-w-0 rounded-xl overflow-hidden">
            <MapView shops={filteredShops} />
          </div>
        </div>
      </main>
    </div>
  );
}
