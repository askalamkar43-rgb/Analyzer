const API_VERSION = 'v2';
const BASE_URL = `https://api.upstox.com/${API_VERSION}`;

// Type Definitions
export interface UserProfile {
  email: string;
  user_name: string;
  user_id: string;
  exchanges: string[];
}

export interface Watchlist {
  name: string;
  instrument_keys: string[];
}

export interface WatchlistResponse {
  data: Watchlist[];
}

export interface UserProfileResponse {
  data: UserProfile;
}

export type CandlestickData = [
  string, // timestamp
  number, // open
  number, // high
  number, // low
  number, // close
  number, // volume
  number // open interest
];

export interface HistoricalDataResponse {
  data: {
    candles: CandlestickData[];
  };
}

// API Helper Functions
async function upstoxFetch(endpoint: string, token: string, options: RequestInit = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
      'Accept': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const errorBody = await response.text();
    console.error(`Upstox API Error (${response.status}): ${errorBody}`);
    throw new Error(`Upstox API request failed with status ${response.status}`);
  }
  return response.json();
}

export function getProfile(token: string): Promise<UserProfileResponse> {
  return upstoxFetch('/user/profile', token);
}

export function getWatchlists(token: string): Promise<WatchlistResponse> {
  return upstoxFetch('/user/get-watchlists', token);
}

export function getHistoricalData(instrumentKey: string, interval: string, toDate: string, fromDate: string, token: string): Promise<HistoricalDataResponse> {
  const endpoint = `/historical-candle/${instrumentKey}/${interval}/${toDate}/${fromDate}`;
  return upstoxFetch(endpoint, token);
}
