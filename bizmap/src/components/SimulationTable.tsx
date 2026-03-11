"use client";

import type { SimulationItem } from "@/services/api";

interface SimulationTableProps {
  data: SimulationItem[];
}

export default function SimulationTable({ data }: SimulationTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80">
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                Business Type
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                Estimated Investment
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                Predicted Monthly Revenue
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                Success Probability
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr
                key={index}
                className="border-b border-slate-100 transition-colors hover:bg-slate-50/50 last:border-0"
              >
                <td className="px-6 py-4">
                  <span className="font-medium text-slate-900">
                    {item.business_type}
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-medium text-slate-700">
                  ${item.estimated_investment.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-right font-semibold text-emerald-600">
                  ${item.predicted_monthly_revenue.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${
                      item.success_probability >= 75
                        ? "bg-emerald-100 text-emerald-700"
                        : item.success_probability >= 60
                        ? "bg-amber-100 text-amber-700"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {item.success_probability}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
