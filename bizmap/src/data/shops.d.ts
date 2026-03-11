export interface Shop {
  id: string;
  name: string;
  location: string;
  rent: number;
  size: number;
  infrastructure_score: number;
  competition_score: number;
  latitude: number;
  longitude: number;
  owner_name?: string;
  owner_phone?: string;
  owner_email?: string;
}

export const shops: Shop[];

export function getShopById(id: string): Shop | undefined;
export function getShops(): Promise<Shop[]>;
