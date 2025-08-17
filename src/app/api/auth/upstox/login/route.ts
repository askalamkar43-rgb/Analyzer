import { NextResponse } from 'next/server';

export function GET() {
  const apiKey = process.env.UPSTOX_API_KEY;
  const redirectUri = process.env.UPSTOX_REDIRECT_URI;
  const state = 'RANDOM_STATE_STRING'; // In production, generate and validate this

  if (!apiKey || !redirectUri) {
    return NextResponse.json({ error: 'Missing Upstox API credentials' }, { status: 500 });
  }

  const authUrl = `https://api.upstox.com/v2/login/authorization/dialog?response_type=code&client_id=${apiKey}&redirect_uri=${encodeURIComponent(redirectUri)}&state=${state}`;

  return NextResponse.redirect(authUrl);
}
