// Environment variables for Supabase
// Create a .env.local file in the root of your project with these variables:

/*
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
*/

// SQL for creating tables in Supabase:
/*

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(50) NOT NULL CHECK (role IN ('entrepreneur', 'seller', 'admin')),
  name VARCHAR(255),
  location JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Shops table
CREATE TABLE shops (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  seller_id UUID NOT NULL REFERENCES users(id),
  category VARCHAR(100),
  rent DECIMAL(10, 2),
  size INTEGER,
  infrastructure_score INTEGER,
  competition_score INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Shop Financials table
CREATE TABLE shop_financials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  monthly_revenue DECIMAL(10, 2),
  startup_cost DECIMAL(10, 2),
  profit_margin DECIMAL(5, 2),
  break_even_months INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Equipment List table
CREATE TABLE equipment_list (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  estimated_cost DECIMAL(10, 2),
  vendor VARCHAR(255),
  specifications TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Success Predictions table
CREATE TABLE success_predictions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  success_probability DECIMAL(3, 2),
  risk_factors JSONB,
  recommendations JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Market Analysis table
CREATE TABLE market_analysis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location VARCHAR(255) NOT NULL,
  demand_score INTEGER,
  competition_score INTEGER,
  growth_trend DECIMAL(5, 2),
  recommended_categories JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for faster queries
CREATE INDEX idx_shops_seller_id ON shops(seller_id);
CREATE INDEX idx_shops_category ON shops(category);
CREATE INDEX idx_shop_financials_shop_id ON shop_financials(shop_id);
CREATE INDEX idx_success_predictions_shop_id ON success_predictions(shop_id);
CREATE INDEX idx_market_analysis_location ON market_analysis(location);

*/
