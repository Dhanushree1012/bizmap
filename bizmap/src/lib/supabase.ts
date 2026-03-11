// Supabase setup and initialization
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Only create client if credentials are available
export const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null

// Database Types
export interface User {
  id: string
  email: string
  role: 'entrepreneur' | 'seller' | 'admin'
  name: string
  created_at: string
  location?: { lat: number; lng: number }
}

export interface Shop {
  id: string
  name: string
  location: string
  latitude: number
  longitude: number
  seller_id: string
  category: string
  rent: number
  size: number
  infrastructure_score: number
  competition_score: number
  created_at: string
  updated_at: string
}

export interface ShopFinancial {
  id: string
  shop_id: string
  monthly_revenue: number
  startup_cost: number
  profit_margin: number
  break_even_months: number
  created_at: string
}

export interface Equipment {
  id: string
  name: string
  category: string
  estimated_cost: number
  vendor?: string
  specifications?: string
  created_at: string
}

export interface SuccessPrediction {
  id: string
  shop_id: string
  success_probability: number
  risk_factors: string[]
  recommendations: string[]
  created_at: string
}

export interface MarketAnalysis {
  id: string
  location: string
  demand_score: number
  competition_score: number
  growth_trend: number
  recommended_categories: string[]
  created_at: string
}
