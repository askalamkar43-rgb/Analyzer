import { NextRequest, NextResponse } from 'next/server';
import { setSession } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    return NextResponse.json({ error: 'Authorization code not found' }, { status: 400 });
  }

  const apiKey = process.env.UPSTOX_API_KEY;
  const apiSecret = process.env.UPSTOX_API_SECRET;
  const redirectUri = process.env.UPSTOX_REDIRECT_URI;

  if (!apiKey || !apiSecret || !redirectUri) {
    return NextResponse.json({ error: 'Missing Upstox API credentials' }, { status: 500 });
  }

  try {
    const response = await fetch('https://api.upstox.com/v2/login/authorization/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/json',
      },
      body: new URLSearchParams({
        code: code,
        client_id: apiKey,
        client_secret: apiSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Upstox token exchange error:', errorData);
      return NextResponse.redirect(new URL('/?error=auth_failed', request.url));
    }

    const data = await response.json();
    const accessToken = data.access_token;
    
    if (accessToken) {
        await setSession(accessToken);
        return NextResponse.redirect(new URL('/', request.url));
    } else {
        throw new Error("Access token not found in response");
    }

  } catch (error) {
    console.error('Callback error:', error);
    return NextResponse.redirect(new URL('/?error=callback_failed', request.url));
  }
}
