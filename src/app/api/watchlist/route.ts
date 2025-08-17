import { getAccessToken } from '@/lib/auth';
import { getWatchlists } from '@/lib/upstox';
import { NextResponse } from 'next/server';

export async function GET() {
  const token = await getAccessToken();
  if (!token) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  try {
    const watchlistsResponse = await getWatchlists(token);
    // Returning the first watchlist for simplicity
    const firstWatchlist = watchlistsResponse.data[0];
    if (!firstWatchlist) {
      return NextResponse.json({ error: 'No watchlist found' }, { status: 404 });
    }
    return NextResponse.json({ data: firstWatchlist });
  } catch (error) {
    console.error('Failed to fetch watchlist:', error);
    return NextResponse.json({ error: 'Failed to fetch watchlist' }, { status: 500 });
  }
}
