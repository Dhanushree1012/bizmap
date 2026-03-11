"use client";

import { useRouter } from "next/navigation";
import { MarketAnalysis } from "@/services/market";

interface MarketAnalysisViewProps {
  analysis: MarketAnalysis;
  onProceed: () => void;
}

export default function MarketAnalysisView({
  analysis,
  onProceed,
}: MarketAnalysisViewProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-medium text-slate-600 mb-2">
            Location Demand Score
          </h3>
          <div className="flex items-end gap-3">
            <div className="text-4xl font-bold text-primary-600">
              {analysis.locationDemand}
            </div>
            <div className="text-sm text-slate-500 mb-2">/100</div>
          </div>
          <div className="mt-4 bg-slate-100 rounded-full h-2 overflow-hidden">
            <div
              className="bg-primary-500 h-full transition-all"
              style={{ width: `${analysis.locationDemand}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-600">
            {analysis.locationDemand > 80
              ? "Excellent demand in this area"
              : "Good demand in this area"}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-medium text-slate-600 mb-2">
            Competition Intensity
          </h3>
          <div className="flex items-end gap-3">
            <div className="text-4xl font-bold text-amber-600">
              {analysis.competitionIntensity}
            </div>
            <div className="text-sm text-slate-500 mb-2">/100</div>
          </div>
          <div className="mt-4 bg-slate-100 rounded-full h-2 overflow-hidden">
            <div
              className="bg-amber-500 h-full transition-all"
              style={{ width: `${analysis.competitionIntensity}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-600">
            {analysis.competitionIntensity < 50
              ? "Low competition - Good opportunity"
              : "Moderate to high competition"}
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-slate-900 mb-4">
          Recommended Shop Categories
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {analysis.recommendedCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition"
            >
              <h4 className="font-semibold text-slate-900 mb-2">
                {category.category}
              </h4>
              <p className="text-xs text-slate-600 mb-3">
                {category.description}
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600">Demand:</span>
                  <span className="font-semibold text-emerald-600">
                    {category.demandScore}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Competition:</span>
                  <span className="font-semibold text-amber-600">
                    {category.competitionScore}%
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-100">
                  <span className="text-slate-600">Est. Revenue:</span>
                  <span className="font-semibold text-primary-600">
                    ₹{category.suggestedRevenue.toLocaleString("en-IN")}/mo
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={onProceed}
          className="flex-1 rounded-lg bg-primary-500 px-4 py-3 font-semibold text-white shadow-lg hover:bg-primary-600 transition"
        >
          Proceed to Create Shop
        </button>
      </div>
    </div>
  );
}
