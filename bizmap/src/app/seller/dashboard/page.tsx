'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import { getSellerShops, getShopFinancials, getMarketAnalysis, createShop } from '@/lib/database'
import { Shop, ShopFinancial, MarketAnalysis } from '@/lib/supabase'

interface ShopWithFinancials extends Shop {
  financials?: ShopFinancial
}

export default function SellerDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [shops, setShops] = useState<ShopWithFinancials[]>([])
  const [marketAnalysis, setMarketAnalysis] = useState<MarketAnalysis | null>(null)
  const [loading, setLoading] = useState(true)
  const [showAddShop, setShowAddShop] = useState(false)
  const [newShop, setNewShop] = useState({
    name: '',
    category: '',
    location: '',
    latitude: 12.9716,
    longitude: 77.5946,
    rent: 0,
    size: 0,
    infrastructure_score: 5,
    competition_score: 5,
    seller_id: ''
  })

  useEffect(() => {
    const checkAuth = () => {
      const userData = localStorage.getItem('bizmap_user')
      if (!userData) {
        router.push('/login')
        return
      }

      const parsedUser = JSON.parse(userData)
      if (parsedUser.role !== 'seller') {
        router.push('/login')
        return
      }

      setUser(parsedUser)
      setNewShop(prev => ({ ...prev, seller_id: parsedUser.id }))
      loadSellerData(parsedUser.id)
    }

    checkAuth()
  }, [router])

  const loadSellerData = async (sellerId: string) => {
    try {
      setLoading(true)

      // Load seller's shops
      const sellerShops = await getSellerShops(sellerId)

      // Load financials for each shop
      const shopsWithFinancials = await Promise.all(
        sellerShops.map(async (shop) => {
          const financials = await getShopFinancials(shop.id)
          return { ...shop, financials: financials || undefined }
        })
      )

      setShops(shopsWithFinancials)

      // Load market analysis for the first shop's location
      if (sellerShops.length > 0) {
        const analysis = await getMarketAnalysis(sellerShops[0].location)
        setMarketAnalysis(analysis)
      }
    } catch (error) {
      console.error('Error loading seller data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddShop = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const createdShop = await createShop(newShop)
      if (createdShop) {
        setShops(prev => [...prev, createdShop])
        setShowAddShop(false)
        setNewShop({
          name: '',
          category: '',
          location: '',
          latitude: 12.9716,
          longitude: 77.5946,
          rent: 0,
          size: 0,
          infrastructure_score: 5,
          competition_score: 5,
          seller_id: user?.id || ''
        })
      }
    } catch (error) {
      console.error('Error creating shop:', error)
    }
  }

  const calculateTotalRevenue = () => {
    return shops.reduce((total, shop) => {
      return total + (shop.financials?.monthly_revenue || 0)
    }, 0)
  }

  const calculateAverageProfitMargin = () => {
    const shopsWithFinancials = shops.filter(shop => shop.financials)
    if (shopsWithFinancials.length === 0) return 0

    const totalMargin = shopsWithFinancials.reduce((total, shop) => {
      return total + (shop.financials?.profit_margin || 0)
    }, 0)

    return totalMargin / shopsWithFinancials.length
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <div className="flex-1 p-8">
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Seller Dashboard</h1>
            <p className="text-gray-600">Manage your shops and track performance</p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Shops</p>
                  <p className="text-2xl font-bold text-gray-900">{shops.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">₹{calculateTotalRevenue().toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg Profit Margin</p>
                  <p className="text-2xl font-bold text-gray-900">{calculateAverageProfitMargin().toFixed(1)}%</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Market Demand</p>
                  <p className="text-2xl font-bold text-gray-900">{marketAnalysis?.demand_score || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Add Shop Button */}
          <div className="mb-6">
            <button
              onClick={() => setShowAddShop(!showAddShop)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {showAddShop ? 'Cancel' : '+ Add New Shop'}
            </button>
          </div>

          {/* Add Shop Form */}
          {showAddShop && (
            <div className="bg-white rounded-lg shadow p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4">Add New Shop</h2>
              <form onSubmit={handleAddShop} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Shop Name</label>
                  <input
                    type="text"
                    required
                    value={newShop.name}
                    onChange={(e) => setNewShop(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    required
                    value={newShop.category}
                    onChange={(e) => setNewShop(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Category</option>
                    <option value="restaurant">Restaurant</option>
                    <option value="retail">Retail</option>
                    <option value="services">Services</option>
                    <option value="technology">Technology</option>
                    <option value="healthcare">Healthcare</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input
                    type="text"
                    required
                    value={newShop.location}
                    onChange={(e) => setNewShop(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Rent (₹)</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={newShop.rent}
                    onChange={(e) => setNewShop(prev => ({ ...prev, rent: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Size (sq ft)</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={newShop.size_sqft}
                    onChange={(e) => setNewShop(prev => ({ ...prev, size_sqft: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Infrastructure Score (1-10)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    max="10"
                    value={newShop.infrastructure_score}
                    onChange={(e) => setNewShop(prev => ({ ...prev, infrastructure_score: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Create Shop
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* My Current Shops */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">My Current Shops</h2>
            </div>
            <div className="p-6">
              {shops.length === 0 ? (
                <div className="text-center py-8">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No shops yet</h3>
                  <p className="mt-1 text-sm text-gray-500">Get started by adding your first shop.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {shops.map((shop) => (
                    <div key={shop.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-lg font-semibold text-gray-900">{shop.name}</h3>
                        <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                          {shop.category}
                        </span>
                      </div>
                      <div className="space-y-2 text-sm text-gray-600">
                        <p><span className="font-medium">Location:</span> {shop.location}</p>
                        <p><span className="font-medium">Size:</span> {shop.size} sq ft</p>
                        <p><span className="font-medium">Rent:</span> ₹{shop.rent.toLocaleString()}/month</p>
                        <p><span className="font-medium">Infrastructure:</span> {shop.infrastructure_score}/10</p>
                        {shop.financials && (
                          <>
                            <p><span className="font-medium">Revenue:</span> ₹{shop.financials.monthly_revenue.toLocaleString()}</p>
                            <p><span className="font-medium">Profit Margin:</span> {shop.financials.profit_margin}%</p>
                          </>
                        )}
                      </div>
                      <div className="mt-4 flex space-x-2">
                        <button
                          onClick={() => router.push(`/seller/shop/${shop.id}`)}
                          className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition-colors"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => router.push(`/entrepreneur/shop-analysis?id=${shop.id}`)}
                          className="flex-1 bg-green-600 text-white px-3 py-2 rounded text-sm hover:bg-green-700 transition-colors"
                        >
                          Analysis
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Market Analysis Section */}
          {marketAnalysis && (
            <div className="mt-8 bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Market Intelligence</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-600">{marketAnalysis.demand_score}/10</div>
                    <div className="text-sm text-gray-600">Demand Level</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-amber-600">{marketAnalysis.competition_level}/10</div>
                    <div className="text-sm text-gray-600">Competition</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{marketAnalysis.growth_potential}%</div>
                    <div className="text-sm text-gray-600">Growth Potential</div>
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="font-medium text-gray-900 mb-2">Key Insights:</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• {marketAnalysis.insights}</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}