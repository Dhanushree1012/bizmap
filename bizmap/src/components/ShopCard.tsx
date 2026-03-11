"use client";

import Link from "next/link";
import type { Shop } from "@/data/shops";

interface ShopCardProps {
  shop: Shop;
  compact?: boolean;
  predictedRevenue?: number;
}

export default function ShopCard({ shop, compact = false, predictedRevenue }: ShopCardProps) {
  const revenue = predictedRevenue ?? Math.round(shop.rent * 2.5);

  if (compact) {
    return (
      <Link
        href={`/shop-details/${shop.id}`}
        className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-primary-200 hover:shadow-md"
      >
        <h3 className="font-semibold text-slate-900">{shop.name}</h3>
        <p className="mt-1 text-sm text-slate-500">{shop.location}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-primary-600">
            ₹{shop.rent.toLocaleString("en-IN")}/mo
          </span>
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
            {shop.size} sqft
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/shop-details/${shop.id}`}
      className="block rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-primary-200 hover:shadow-lg"
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{shop.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{shop.location}</p>
        </div>
        <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700">
          Score: {shop.infrastructure_score}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-slate-500">Rent</p>
          <p className="font-semibold text-slate-900">
            ₹{shop.rent.toLocaleString("en-IN")}/mo
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Size</p>
          <p className="font-semibold text-slate-900">{shop.size} sqft</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Infrastructure</p>
          <p className="font-semibold text-emerald-600">{shop.infrastructure_score}%</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Competition</p>
          <p className="font-semibold text-amber-600">{shop.competition_score}%</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-sm text-slate-600">Predicted Revenue</span>
        <span className="text-lg font-bold text-primary-600">
          ₹{revenue.toLocaleString("en-IN")}/mo
        </span>
      </div>
    </Link>
  );
}
