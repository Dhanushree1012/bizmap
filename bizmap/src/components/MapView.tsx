"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import type { Shop } from "@/data/shops";

interface MapViewProps {
  shops: Shop[];
}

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

function getMarkerColor(shop: Shop): string {
  if (shop.infrastructure_score >= 90) return "#10b981";
  if (shop.infrastructure_score >= 80) return "#0ea5e9";
  return "#f59e0b";
}

function createCustomIcon(color: string) {
  return L.divIcon({
    className: "shop-marker",
    html: `<div style="width:36px;height:36px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;color:white;font-weight:bold;font-size:16px;">🏪</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
}

function MapBounds({ shops }: { shops: Shop[] }) {
  const map = useMap();
  useEffect(() => {
    if (shops.length > 0) {
      const bounds = L.latLngBounds(
        shops.map((s) => [s.latitude, s.longitude] as L.LatLngTuple)
      );
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    }
  }, [map, shops]);
  return null;
}

function ShopMarker({ shop }: { shop: Shop }) {
  const color = getMarkerColor(shop);
  const icon = createCustomIcon(color);

  return (
    <Marker
      position={[shop.latitude, shop.longitude]}
      icon={icon}
      eventHandlers={{
        click: () => {},
      }}
    >
      <Popup>
        <div className="min-w-[240px] p-1">
          <h3 className="text-base font-semibold text-slate-900 mb-2">
            {shop.name}
          </h3>
          <p className="text-sm text-slate-600 mb-3">{shop.location}</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Rent</span>
              <span className="font-medium text-slate-900">
                ₹{shop.rent.toLocaleString("en-IN")}/mo
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Size</span>
              <span className="font-medium text-slate-900">
                {shop.size} sqft
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Infrastructure</span>
              <span className="font-medium text-emerald-600">
                {shop.infrastructure_score}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Competition</span>
              <span className="font-medium text-amber-600">
                {shop.competition_score}%
              </span>
            </div>
          </div>
          <div className="mt-3 p-2 rounded-lg bg-primary-50 border border-primary-100">
            <p className="text-xs font-medium text-primary-800 mb-1">
              Quick recommendation
            </p>
            <p className="text-xs text-primary-700">
              {getQuickRecommendation(shop)}
            </p>
          </div>
          <a
            href={`/shop-details/${shop.id}`}
            className="mt-3 block w-full text-center py-2 px-3 rounded-lg bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium transition-colors"
          >
            View Details →
          </a>
        </div>
      </Popup>
    </Marker>
  );
}

export default function MapView({ shops }: MapViewProps) {
  return (
    <div className="h-full min-h-[500px] w-full rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <MapContainer
        center={[12.9716, 77.5946]}
        zoom={12}
        scrollWheelZoom={true}
        className="h-full w-full"
        style={{ minHeight: 500 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {shops.map((shop) => (
          <ShopMarker key={shop.id} shop={shop} />
        ))}
        {shops.length > 0 && <MapBounds shops={shops} />}
      </MapContainer>
    </div>
  );
}
