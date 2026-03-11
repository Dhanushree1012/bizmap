"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function SellerProceedPage() {
  // similar to entrepreneur analyze, but focused on seller actions
  const router = useRouter();
  
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("bizmap_user");
        const user = stored ? JSON.parse(stored) : null;
        if (user?.role !== "seller") {
          const dest = user?.role === "admin" ? "/dashboard" : "/entrepreneur/analyze";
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
            <h1 className="text-2xl font-bold text-slate-900">Seller Dashboard</h1>
            <p className="mt-1 text-slate-600">
              Manage your listings and add new shops to the map.
            </p>
          </div>

          <div className="mb-6">
            <a
              href="/add-shop"
              className="inline-block rounded-lg bg-primary-500 px-4 py-2 text-white font-semibold shadow hover:bg-primary-600 transition"
            >
              Add New Shop
            </a>
          </div>

          {/* Could show a list of shops added by this user in future */}
          <p className="text-slate-600">You can view and manage your shop listings from the map page.</p>
        </div>
      </main>
    </div>
  );
}