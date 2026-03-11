"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { useShops } from "@/context/ShopsContext";

export default function AddShopPage() {
  const router = useRouter();
  const { addShop } = useShops();
  const [isSeller, setIsSeller] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("bizmap_user");
        const user = stored ? JSON.parse(stored) : null;
        setIsSeller(user?.role === "seller");
        if (user?.role !== "seller") {
          router.replace("/dashboard");
        }
      } catch {
        router.replace("/login");
      }
    }
  }, [router]);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    rent: "",
    size: "",
    infrastructure_score: "",
    competition_score: "",
    latitude: "",
    longitude: "",
    owner_name: "",
    owner_phone: "",
    owner_email: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addShop({
      name: formData.name,
      location: formData.location,
      rent: parseInt(formData.rent, 10) || 0,
      size: parseInt(formData.size, 10) || 0,
      infrastructure_score: parseInt(formData.infrastructure_score, 10) || 0,
      competition_score: parseInt(formData.competition_score, 10) || 0,
      latitude: parseFloat(formData.latitude) || 12.9716,
      longitude: parseFloat(formData.longitude) || 77.5946,
      owner_name: formData.owner_name || undefined,
      owner_phone: formData.owner_phone || undefined,
      owner_email: formData.owner_email || undefined,
    });
    setSuccess(true);
    setFormData({
      name: "",
      location: "",
      rent: "",
      size: "",
      infrastructure_score: "",
      competition_score: "",
      latitude: "",
      longitude: "",
      owner_name: "",
      owner_phone: "",
      owner_email: "",
    });
    setTimeout(() => {
      setSuccess(false);
      router.push("/map");
    }, 1500);
  };

  if (isSeller === null) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-500">Loading...</p>
      </div>
    );
  }
  if (isSeller === false) return null;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Sidebar />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-2xl">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Add Shop</h1>
          <p className="text-slate-600 mb-6">
            Add a new shop listing to the map. Fill in the details below.
          </p>

          {success && (
            <div className="mb-6 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-emerald-700">
              Shop added successfully! Redirecting to map...
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h2 className="font-semibold text-slate-900">Basic Info</h2>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Shop Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Orion Mall Unit"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Location *
                </label>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g. MG Road, Bangalore"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Rent (₹/mo) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.rent}
                    onChange={(e) => setFormData({ ...formData, rent: e.target.value })}
                    placeholder="45000"
                    className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Size (sqft) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.size}
                    onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                    placeholder="1200"
                    className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Infrastructure Score (0-100) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    max="100"
                    value={formData.infrastructure_score}
                    onChange={(e) =>
                      setFormData({ ...formData, infrastructure_score: e.target.value })
                    }
                    placeholder="85"
                    className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Competition Score (0-100) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    max="100"
                    value={formData.competition_score}
                    onChange={(e) =>
                      setFormData({ ...formData, competition_score: e.target.value })
                    }
                    placeholder="55"
                    className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Latitude *
                  </label>
                  <input
                    type="number"
                    required
                    step="any"
                    value={formData.latitude}
                    onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                    placeholder="12.9716"
                    className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Longitude *
                  </label>
                  <input
                    type="number"
                    required
                    step="any"
                    value={formData.longitude}
                    onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                    placeholder="77.5946"
                    className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h2 className="font-semibold text-slate-900">Owner Info (Optional)</h2>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Owner Name
                </label>
                <input
                  type="text"
                  value={formData.owner_name}
                  onChange={(e) => setFormData({ ...formData, owner_name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Phone
                </label>
                <input
                  type="text"
                  value={formData.owner_phone}
                  onChange={(e) => setFormData({ ...formData, owner_phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.owner_email}
                  onChange={(e) => setFormData({ ...formData, owner_email: e.target.value })}
                  placeholder="owner@email.com"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="rounded-lg bg-primary-500 px-6 py-3 font-semibold text-white hover:bg-primary-600 transition-colors"
              >
                Add Shop
              </button>
              <button
                type="button"
                onClick={() => router.push("/map")}
                className="rounded-lg border border-slate-300 px-6 py-3 font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
