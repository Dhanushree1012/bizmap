"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import SimulationTable from "@/components/SimulationTable";
import RevenueChart from "@/components/RevenueChart";
import {
  getSimulationData,
  getRevenueData,
} from "@/services/api";
import type { SimulationItem } from "@/services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function SimulationPage() {
  const [simulationData, setSimulationData] = useState<SimulationItem[]>([]);
  const [revenueData, setRevenueData] = useState<Awaited<ReturnType<typeof getRevenueData>>>([]);

  useEffect(() => {
    getSimulationData().then(setSimulationData);
    getRevenueData().then(setRevenueData);
  }, []);

  const profitChartData = simulationData.map((item) => ({
    name: item.business_type,
    revenue: item.predicted_monthly_revenue,
    investment: item.estimated_investment / 12,
    profit: item.predicted_monthly_revenue - item.estimated_investment / 12,
  }));

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Sidebar />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">
              Business Simulation
            </h1>
            <p className="mt-1 text-slate-600">
              Compare different business ideas for your shop location.
            </p>
          </div>

          <div className="mb-8">
            <SimulationTable data={simulationData} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold text-slate-900">
                Profit Comparison by Business Type
              </h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={profitChartData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      dataKey="name"
                      stroke="#64748b"
                      fontSize={11}
                      tickLine={false}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis
                      stroke="#64748b"
                      fontSize={12}
                      tickLine={false}
                      tickFormatter={(value) => `$${value}`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e2e8f0",
                        borderRadius: "8px",
                        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
                    />
                    <Legend />
                    <Bar dataKey="revenue" fill="#0ea5e9" name="Monthly Revenue" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="investment" fill="#94a3b8" name="Monthly Investment" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="profit" fill="#10b981" name="Net Profit" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <RevenueChart data={revenueData} title="Revenue Trend Forecast" />
          </div>
        </div>
      </main>
    </div>
  );
}
