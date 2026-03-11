# BizMap - Multi-Role Business Discovery Platform

## Setup Instructions

### 1. Supabase Setup

1. Create a Supabase project at https://supabase.com
2. Copy your project URL and anon key
3. Create a `.env.local` file in the project root:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 2. Database Setup

Run the SQL commands from `SUPABASE_SETUP.sql` in your Supabase SQL editor to create all tables and indexes.

### 3. Install Supabase Client

```bash
npm install @supabase/supabase-js
```

### 4. Run the Application

```bash
npm run dev
```

Visit `http://localhost:3000`

## Features by Role

### Entrepreneur
- **Shop Explorer**: Browse and filter all available shops
- **Distance Calculation**: See shops near your location
- **Financial Analysis**: View revenue, startup costs, profit margins
- **Success Prediction**: AI-powered business success probability
- **Equipment Lists**: Required equipment with costs
- **Shop Comparison**: Compare multiple shops side by side
- **Investment Calculator**: Calculate your investment needs

### Seller
- **Shop Management**: View, edit, and delete your shops
- **Market Analysis**: Pre-creation analysis with demand scores
- **Performance Monitoring**: Track shop performance metrics
- **Revenue Analytics**: Monthly revenue trends
- **Demand Trends**: See how demand changes over time
- **Add New Shops**: Create new shop listings with market insights

### Admin
- **User Management**: Manage entrepreneurs and sellers
- **Shop Administration**: Monitor all shops on platform
- **Market Intelligence**: View market trends and analysis
- **Equipment Database**: Manage equipment catalog
- **Platform Analytics**: Overall platform statistics
- **Success Metrics**: Track business success rates

## Project Structure

```
src/
├── app/
│   ├── entrepreneur/
│   │   ├── shop-explorer/
│   │   ├── shop-analysis/
│   │   └── analyze/
│   ├── seller/
│   │   ├── proceed/
│   │   └── ...
│   ├── admin/
│   │   └── dashboard/
│   ├── login/
│   ├── signup/
│   └── profile/
├── lib/
│   ├── supabase.ts
│   └── database.ts
├── components/
│   └── (UI components)
└── services/
    └── (business logic)
```

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=           # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=      # Supabase anon key
```

## Database Tables

- `users` - User accounts with roles
- `shops` - Shop listings
- `shop_financials` - Financial data per shop
- `equipment_list` - Equipment catalog
- `success_predictions` - AI predictions for shops
- `market_analysis` - Market intelligence data

## Technology Stack

- Next.js 14+ (App Router)
- React 18+
- TypeScript
- Tailwind CSS
- Supabase (PostgreSQL)
- Geolocation API

## Next Steps

1. Set up Supabase account and database
2. Configure environment variables
3. Run database setup SQL
4. Start development server
5. Test with different user roles
