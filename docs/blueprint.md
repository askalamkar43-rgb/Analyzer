# **App Name**: Upstox Analyzer

## Core Features:

- Upstox Authentication: Handle OAuth2 flow with Upstox for user authentication and authorization to access their watchlist and market data. Stores the access token in-memory for this MVP implementation.
- Watchlist Fetching: Fetch and display the user's watchlist instruments from the Upstox API.  This excludes trade placement or order modifications.
- Market Data Retrieval: Retrieve candlestick data and technical indicators (RSI, MACD, EMA) for a selected stock from Upstox.
- Candlestick Chart: Display candlestick charts using a charting library (Recharts or TradingView Lightweight Charts).
- Technical Indicator Display: Show technical indicators (RSI, MACD, EMA) below the candlestick chart for detailed analysis.
- News Retrieval: Fetch the latest news articles related to the selected stock symbol.
- News Display: Display related news articles in a dedicated section below the chart, updating based on the selected stock.

## Style Guidelines:

- Primary color: Deep sky blue (#42A5F5) for a clean, trustworthy feel.
- Background color: Light gray (#F5F5F5), providing a neutral backdrop.
- Accent color: Orange (#FFB74D) to highlight key interactive elements and data points.
- Font pairing: 'Inter' for headlines and body text, creating a modern and readable interface.
- Use clear and simple icons for navigation and to represent different data types.
- Dashboard layout with a left-side watchlist and a right-side chart and news section.
- Subtle transitions and animations for chart updates and data loading.