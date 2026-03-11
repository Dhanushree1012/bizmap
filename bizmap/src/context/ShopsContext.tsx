"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { shops as baseShops } from "@/data/shops";
import type { Shop } from "@/data/shops";

const STORAGE_KEY = "bizmap_added_shops";

interface ShopsContextType {
  shops: Shop[];
  addShop: (shop: Omit<Shop, "id">) => Shop;
  getShopById: (id: string) => Shop | undefined;
}

const ShopsContext = createContext<ShopsContextType | null>(null);

function loadAddedShops(): Shop[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveAddedShops(shops: Shop[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(shops));
}

export function ShopsProvider({ children }: { children: React.ReactNode }) {
  const [addedShops, setAddedShops] = useState<Shop[]>([]);

  useEffect(() => {
    setAddedShops(loadAddedShops());
  }, []);

  const addShop = useCallback((shopData: Omit<Shop, "id">) => {
    const id = `added-${Date.now()}`;
    const newShop: Shop = { ...shopData, id };
    setAddedShops((prev) => {
      const updated = [...prev, newShop];
      saveAddedShops(updated);
      return updated;
    });
    return newShop;
  }, []);

  const getShopById = useCallback(
    (id: string) => {
      const fromAdded = addedShops.find((s) => s.id === id);
      if (fromAdded) return fromAdded;
      return baseShops.find((s) => s.id === id);
    },
    [addedShops]
  );

  const shops = [...baseShops, ...addedShops];

  return (
    <ShopsContext.Provider value={{ shops, addShop, getShopById }}>
      {children}
    </ShopsContext.Provider>
  );
}

export function useShops() {
  const ctx = useContext(ShopsContext);
  if (!ctx) {
    return {
      shops: baseShops,
      addShop: () => {
        throw new Error("useShops must be used within ShopsProvider");
      },
      getShopById: (id: string) => baseShops.find((s) => s.id === id),
    };
  }
  return ctx;
}
