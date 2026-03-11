# BizMap – AI Business Opportunity Intelligence Platform

A modern SaaS web application frontend for discovering and analyzing business opportunities with AI-powered insights.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS**
- **Leaflet** (Interactive maps)
- **Recharts** (Data visualization)

## Getting Started

1. **Open a terminal** in the `bizmap` folder (the one containing `package.json`):
   ```
   e:\bizmap\bizmap
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open **http://localhost:3000** in your browser.

**Alternative:** Double-click `run.bat` in the `e:\bizmap` folder to start the app.

## Project Structure

```
src/
├── app/
│   ├── login/          # Login page
│   ├── dashboard/      # Dashboard with metrics & charts
│   ├── map/            # Map Explorer with Leaflet
│   ├── shop-details/   # Individual shop details
│   ├── simulation/     # Business simulation comparison
│   └── profile/        # User profile
├── components/
│   ├── Navbar.tsx
│   ├── Sidebar.tsx
│   ├── ShopCard.tsx
│   ├── MapView.tsx
│   ├── RecommendationCard.tsx
│   ├── SimulationTable.tsx
│   └── RevenueChart.tsx
└── services/
    └── api.ts          # Mock data & API (api.js equivalent)
```

## Features

- **Login**: Email/password with role selection (Entrepreneur, Seller, Admin)
- **Dashboard**: KPI cards, revenue chart, featured shops
- **Map Explorer**: Interactive map with filters (location, rent range, business type)
- **Shop Details**: Full shop info, AI recommendations, owner contact
- **Business Simulation**: Compare business ideas with tables and profit charts

## Mock Data

The app uses mock data from `src/services/api.ts`. Replace with real API calls when connecting to a backend.
