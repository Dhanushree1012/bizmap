import { supabase, Shop, ShopFinancial, Equipment, SuccessPrediction, MarketAnalysis } from '@/lib/supabase'

// Safely handle missing Supabase
const getSupabase = () => {
  if (!supabase) {
    console.error('Supabase client not initialized. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables.')
    throw new Error('Supabase not configured')
  }
  return supabase
}

// Shop queries
export const getShops = async (): Promise<Shop[]> => {
  try {
    const client = getSupabase()
    const { data, error } = await client
      .from('shops')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching shops:', error)
      return []
    }
    return data || []
  } catch (err) {
    console.error('Supabase client not available during build')
    return []
  }
}

export const getShopById = async (id: string): Promise<Shop | null> => {
  try {
    const client = getSupabase()
    const { data, error } = await client
      .from('shops')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.error('Error fetching shop:', error)
      return null
    }
    return data
  } catch (err) {
    console.error('Supabase client not available')
    return null
  }
}

export const getSellerShops = async (sellerId: string): Promise<Shop[]> => {
  try {
    const client = getSupabase()
    const { data, error } = await client
      .from('shops')
      .select('*')
      .eq('seller_id', sellerId)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching seller shops:', error)
      return []
    }
    return data || []
  } catch (err) {
    console.error('Supabase client not available')
    return []
  }
}

export const getShopsNearLocation = async (
  lat: number,
  lng: number,
  radiusKm: number = 5
): Promise<Shop[]> => {
  try {
    const client = getSupabase()
    const { data, error } = await client
      .from('shops')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching nearby shops:', error)
      return []
    }

    // Filter by distance using Haversine formula
    return (data || []).filter((shop) => {
      const distance = calculateDistance(lat, lng, shop.latitude, shop.longitude)
      return distance <= radiusKm
    })
  } catch (err) {
    console.error('Supabase client not available')
    return []
  }
}

export const createShop = async (shop: Omit<Shop, 'id' | 'created_at' | 'updated_at'>) => {
  const { data, error } = await supabase
    .from('shops')
    .insert([shop])
    .select()

  if (error) {
    console.error('Error creating shop:', error)
    return null
  }
  return data?.[0] || null
}

// Shop Financials
export const getShopFinancials = async (shopId: string): Promise<ShopFinancial | null> => {
  try {
    const client = getSupabase()
    const { data, error } = await client
      .from('shop_financials')
      .select('*')
      .eq('shop_id', shopId)
      .single()

    if (error) {
      console.error('Error fetching financials:', error)
      return null
    }
    return data
  } catch (err) {
    console.error('Supabase client not available')
    return null
  }
}

export const createShopFinancial = async (financial: Omit<ShopFinancial, 'id' | 'created_at'>) => {
  const { data, error } = await supabase
    .from('shop_financials')
    .insert([financial])
    .select()

  if (error) {
    console.error('Error creating financial record:', error)
    return null
  }
  return data?.[0] || null
}

// Equipment
export const getEquipment = async (category?: string): Promise<Equipment[]> => {
  let query = supabase.from('equipment_list').select('*')

  if (category) {
    query = query.eq('category', category)
  }

  const { data, error } = await query

  if (error) {
    console.error('Error fetching equipment:', error)
    return []
  }
  return data || []
}

// Success Predictions
export const getSuccessPrediction = async (shopId: string): Promise<SuccessPrediction | null> => {
  try {
    const client = getSupabase()
    const { data, error } = await client
      .from('success_predictions')
      .select('*')
      .eq('shop_id', shopId)
      .single()

    if (error) {
      console.error('Error fetching prediction:', error)
      return null
    }
    return data
  } catch (err) {
    console.error('Supabase client not available')
    return null
  }
}

export const createSuccessPrediction = async (prediction: Omit<SuccessPrediction, 'id' | 'created_at'>) => {
  const { data, error } = await supabase
    .from('success_predictions')
    .insert([prediction])
    .select()

  if (error) {
    console.error('Error creating prediction:', error)
    return null
  }
  return data?.[0] || null
}

// Market Analysis
export const getMarketAnalysis = async (location: string): Promise<MarketAnalysis | null> => {
  const { data, error } = await supabase
    .from('market_analysis')
    .select('*')
    .eq('location', location)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  if (error) {
    console.error('Error fetching market analysis:', error)
    return null
  }
  return data
}

// Helper function: Calculate distance between coordinates (Haversine formula)
export function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371 // Radius of the Earth in km
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function toRad(value: number): number {
  return (value * Math.PI) / 180
}
