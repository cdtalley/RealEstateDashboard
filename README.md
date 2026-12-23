# Real Estate Portfolio Dashboard

A Next.js and TypeScript analytics dashboard that shows portfolio value, revenue, occupancy, ROI, cap rate, and market trends for association admins and portfolio managers. It solves the need for a clear, interactive view of portfolio health by generating a synthetic 150-property dataset in `lib/data-generator.ts`, serving those rows from App Router API routes, and rendering them with Recharts charts and a Leaflet map. Every property, rent figure, and chart series is synthetic demo data: not live listings or market results.

**Live demo:** [cdtalley.github.io/RealEstateDashboard](https://cdtalley.github.io/RealEstateDashboard/)

## Features

- **Portfolio metrics**: Portfolio value, revenue, occupancy rates, and ROI tracking
- **Visualizations**: 
  - Revenue & expenses time series analysis
  - Occupancy rate trends
  - Linear trend revenue forecast (6-month extrapolation)
  - Cash flow analysis
  - Market trends and price analysis
  - Top performing properties
  - Price segment analysis and occupancy/ROI heatmap
  - Interactive Leaflet map and geographic distribution
- **Interactive Property Table**: Sortable, filterable property portfolio with search functionality
- **Synthetic data**: generated server-side, 150 properties across 8 US cities; no real property data
- **UI**: responsive dark theme with Framer Motion transitions
- **Typed end to end**: TypeScript throughout, memoized chart computations

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Advanced charting library
- **Leaflet / react-leaflet** - Interactive geospatial map
- **Framer Motion** - Smooth animations
- **Lucide React** - Modern icon library
- **date-fns** - Date manipulation

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm ci
```

2. Run tests:
```bash
npm test
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── api/              # API routes for data endpoints
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main dashboard page
├── components/           # React components
│   ├── Dashboard.tsx     # Main dashboard container
│   ├── MetricCard.tsx    # Key metrics display
│   ├── RevenueChart.tsx  # Revenue visualization
│   ├── OccupancyChart.tsx
│   ├── CashFlowChart.tsx
│   ├── ForecastChart.tsx
│   ├── MarketTrendsChart.tsx
│   ├── PropertyPerformanceChart.tsx
│   ├── GeographicDistribution.tsx
│   ├── GeoSpatialMap.tsx
│   ├── PriceSegmentAnalysis.tsx
│   ├── AccessRateHeatmap.tsx
│   ├── PortfolioInsights.tsx
│   ├── PropertyTable.tsx
│   └── PropertyDetailModal.tsx
├── lib/
│   ├── types.ts          # TypeScript interfaces
│   ├── data-generator.ts # Synthetic data generation
│   ├── paths.ts          # basePath-aware API URLs
│   └── utils.ts          # Formatting helpers
└── tests/
    └── synthetic-data.test.mts
```

## Data Generation

The dashboard uses programmatically generated realistic data including:
- 150 properties across 8 major US cities
- 24 months of financial metrics
- 36 months of market trends
- Property performance metrics
- Geographic distribution data

All data is generated server-side via API routes for optimal performance. On the GitHub Pages static export, those routes are prerendered at build time.

## Key Metrics Tracked

- **Portfolio Value**: Total current value of all properties
- **Annual Revenue**: Total rental income
- **Occupancy Rate**: Average occupancy across portfolio
- **ROI**: Return on investment metrics
- **Cap Rate**: Capitalization rate analysis
- **Market Trends**: Price and rent trends over time
- **Geographic Distribution**: Properties by location

## Customization

Extension points:
- Modify data generation in `lib/data-generator.ts`
- Adjust visualizations in component files
- Update styling via Tailwind classes
- Add new metrics by extending types in `lib/types.ts`

## Performance Optimizations

- Server-side data generation
- Client-side memoization for expensive computations
- Optimized re-renders with React hooks
- Efficient chart rendering with Recharts

## License

MIT
