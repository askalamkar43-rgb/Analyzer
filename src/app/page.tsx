import { getAccessToken } from '@/lib/auth';
import { getProfile, getWatchlists } from '@/lib/upstox';
import LoginPage from '@/components/login-page';
import { Dashboard } from '@/components/dashboard';

export default async function Home() {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return <LoginPage />;
  }

  try {
    const [user, watchlists] = await Promise.all([
      getProfile(accessToken),
      getWatchlists(accessToken),
    ]);

    // For this demo, we'll use the first watchlist.
    const firstWatchlist = watchlists.data[0];

    return <Dashboard user={user.data} initialWatchlist={firstWatchlist} />;
  } catch (error) {
    console.error('Failed to fetch initial data:', error);
    // This could happen if the token is expired/invalid.
    // We'll show the login page to allow re-authentication.
    return <LoginPage error="Session expired. Please log in again." />;
  }
}
