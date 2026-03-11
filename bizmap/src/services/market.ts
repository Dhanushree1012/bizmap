export interface ShopOpportunity {
  id: string;
  category: string;
  demandScore: number;
  competitionScore: number;
  suggestedRevenue: number;
  description: string;
}

export interface MarketAnalysis {
  locationDemand: number;
  competitionIntensity: number;
  recommendedCategories: ShopOpportunity[];
}

// Mock AI suggestions based on location
export const getMarketAnalysis = (location?: string): MarketAnalysis => {
  const opportunities: ShopOpportunity[] = [
    {
      id: "1",
      category: "Café & Bakery",
      demandScore: 85,
      competitionScore: 45,
      suggestedRevenue: 8500,
      description: "High demand, moderate competition. Good for foot traffic areas.",
    },
    {
      id: "2",
      category: "Tech Accessories Store",
      demandScore: 78,
      competitionScore: 52,
      suggestedRevenue: 7200,
      description: "Growing demand in IT hubs. Check location demand first.",
    },
    {
      id: "3",
      category: "Salon & Spa",
      demandScore: 82,
      competitionScore: 38,
      suggestedRevenue: 6500,
      description: "Excellent demand, low competition. Prime opportunity.",
    },
    {
      id: "4",
      category: "Fitness Center",
      demandScore: 75,
      competitionScore: 55,
      suggestedRevenue: 12000,
      description: "Moderate demand but high margins. Growing trend.",
    },
    {
      id: "5",
      category: "Cloud Kitchen",
      demandScore: 88,
      competitionScore: 62,
      suggestedRevenue: 15000,
      description: "High demand, moderate competition. Lower setup cost.",
    },
  ];

  return {
    locationDemand: Math.floor(Math.random() * 20) + 75,
    competitionIntensity: Math.floor(Math.random() * 30) + 40,
    recommendedCategories: opportunities,
  };
};

export const getSellerShops = (sellerEmail?: string) => {
  // In a real app, this would fetch from a database
  // For now, return shops from added_shops storage that match seller
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem("bizmap_added_shops");
    if (!stored) return [];

    const shops = JSON.parse(stored);
    // Filter by seller email if provided
    if (sellerEmail) {
      return shops.filter(
        (shop: any) =>
          shop.owner_email === sellerEmail || shop.created_by === sellerEmail
      );
    }
    return shops;
  } catch {
    return [];
  }
};
