"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { getShopFinancials, getSuccessPrediction, getEquipment } from "@/lib/database";
import type { ShopFinancial, SuccessPrediction, Equipment } from "@/lib/supabase";

export default function ShopAnalysis() {
  const router = useRouter();
  const [shopId, setShopId] = useState<string | null>(null);
  const [financials, setFinancials] = useState<ShopFinancial | null>(null);
  const [prediction, setPrediction] = useState<SuccessPrediction | null>(null);
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const path = window.location.pathname;
    const id = path.split("/").pop();
    if (id) {
      setShopId(id);
      loadData(id);
    }
  }, []);

  const loadData = async (id: string) => {
    try {
      const [fin, pred, equip] = await Promise.all([
        getShopFinancials(id),
        getSuccessPrediction(id),
        getEquipment(),
      ]);

      setFinancials(fin);
      setPrediction(pred);
      setEquipment(equip);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-500">Loading analysis...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Sidebar />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-8">Shop Analysis</h1>

          {/* Financial Overview */}
          {financials && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <p className="text-sm text-slate-600 mb-2">Monthly Revenue</p>
                <p className="text-2xl font-bold text-emerald-600">
                  ₹{financials.monthly_revenue?.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <p className="text-sm text-slate-600 mb-2">Startup Cost</p>
                <p className="text-2xl font-bold text-primary-600">
                  ₹{financials.startup_cost?.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <p className="text-sm text-slate-600 mb-2">Profit Margin</p>
                <p className="text-2xl font-bold text-blue-600">
                  {financials.profit_margin?.toFixed(1)}%
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <p className="text-sm text-slate-600 mb-2">Break-Even</p>
                <p className="text-2xl font-bold text-amber-600">
                  {financials.break_even_months} months
                </p>
              </div>
            </div>
          )}

          {/* Success Prediction */}
          {prediction && (
            <div className="rounded-lg border border-slate-200 bg-white p-6 mb-8">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                AI Business Success Prediction
              </h2>
              <div className="flex items-center gap-4 mb-6">
                <div className="text-center">
                  <div className="text-5xl font-bold text-primary-600">
                    {(prediction.success_probability * 100).toFixed(0)}%
                  </div>
                  <p className="text-sm text-slate-600">Success Probability</p>
                </div>
                <div className="flex-1">
                  <div className="bg-slate-200 rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-primary-500 h-full"
                      style={{ width: `${prediction.success_probability * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Equipment List */}
          {equipment.length > 0 && (
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Required Equipment</h2>
              <div className="space-y-3">
                {equipment.slice(0, 5).map((item) => (
                  <div key={item.id} className="flex items-center justify-between border-b pb-3">
                    <div>
                      <p className="font-semibold text-slate-900">{item.name}</p>
                      <p className="text-sm text-slate-600">{item.category}</p>
                    </div>
                    <p className="font-bold text-slate-900">
                      ₹{item.estimated_cost?.toLocaleString("en-IN")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
