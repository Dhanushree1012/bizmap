export interface Shop {
  id: string;
  location: string;
  address: string;
  rent: number;
  size: number;
  infrastructure_score: number;
  competition_score: number;
  predicted_revenue: number;
  lat: number;
  lng: number;
  business_type?: string;
  success_probability?: number;
  owner_name?: string;
  owner_phone?: string;
  owner_email?: string;
}

export interface SimulationItem {
  business_type: string;
  estimated_investment: number;
  predicted_monthly_revenue: number;
  success_probability: number;
}

export const mockShops: Shop[] = [
  {
    id: "1",
    location: "Downtown Plaza",
    address: "123 Main Street, City Center",
    rent: 2500,
    size: 120,
    infrastructure_score: 92,
    competition_score: 45,
    predicted_revenue: 8500,
    lat: 40.7128,
    lng: -74.006,
    owner_name: "John Smith",
    owner_phone: "+1 555-0101",
    owner_email: "john.smith@email.com",
  },
  {
    id: "2",
    location: "Riverside Mall",
    address: "456 River Road, Waterfront",
    rent: 3200,
    size: 180,
    infrastructure_score: 88,
    competition_score: 62,
    predicted_revenue: 12000,
    lat: 40.7189,
    lng: -74.005,
    owner_name: "Sarah Johnson",
    owner_phone: "+1 555-0102",
    owner_email: "sarah.j@email.com",
  },
  {
    id: "3",
    location: "Tech Hub District",
    address: "789 Innovation Ave",
    rent: 4500,
    size: 200,
    infrastructure_score: 95,
    competition_score: 78,
    predicted_revenue: 18500,
    lat: 40.705,
    lng: -74.015,
    owner_name: "Michael Chen",
    owner_phone: "+1 555-0103",
    owner_email: "m.chen@email.com",
  },
  {
    id: "4",
    location: "Green Valley Square",
    address: "321 Park Lane",
    rent: 1800,
    size: 90,
    infrastructure_score: 75,
    competition_score: 35,
    predicted_revenue: 5200,
    lat: 40.72,
    lng: -73.99,
    owner_name: "Emily Davis",
    owner_phone: "+1 555-0104",
    owner_email: "emily.d@email.com",
  },
  {
    id: "5",
    location: "University District",
    address: "555 Campus Drive",
    rent: 2100,
    size: 110,
    infrastructure_score: 82,
    competition_score: 55,
    predicted_revenue: 7200,
    lat: 40.708,
    lng: -74.008,
    owner_name: "David Wilson",
    owner_phone: "+1 555-0105",
    owner_email: "d.wilson@email.com",
  },
];

export const mockSimulationData: SimulationItem[] = [
  { business_type: "Café & Bakery", estimated_investment: 45000, predicted_monthly_revenue: 8500, success_probability: 78 },
  { business_type: "Retail Store", estimated_investment: 65000, predicted_monthly_revenue: 12000, success_probability: 72 },
  { business_type: "Restaurant", estimated_investment: 95000, predicted_monthly_revenue: 18500, success_probability: 65 },
  { business_type: "Salon & Spa", estimated_investment: 35000, predicted_monthly_revenue: 5200, success_probability: 82 },
  { business_type: "Tech Accessories", estimated_investment: 28000, predicted_monthly_revenue: 7200, success_probability: 75 },
];

export const mockRevenueData = [
  { month: "Jan", revenue: 4200 },
  { month: "Feb", revenue: 5100 },
  { month: "Mar", revenue: 6200 },
  { month: "Apr", revenue: 5800 },
  { month: "May", revenue: 7500 },
  { month: "Jun", revenue: 8200 },
  { month: "Jul", revenue: 9100 },
  { month: "Aug", revenue: 8800 },
  { month: "Sep", revenue: 9500 },
  { month: "Oct", revenue: 10200 },
  { month: "Nov", revenue: 11800 },
  { month: "Dec", revenue: 12500 },
];

export const getShops = (): Promise<Shop[]> => Promise.resolve(mockShops);
export const getShopById = (id: string): Promise<Shop | undefined> =>
  Promise.resolve(mockShops.find((s) => s.id === id));
export const getSimulationData = (): Promise<SimulationItem[]> =>
  Promise.resolve(mockSimulationData);
export const getRevenueData = () => Promise.resolve(mockRevenueData);
