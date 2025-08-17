import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: { symbol: string } }
) {
  const { symbol } = params;
  
  // Mock data as Upstox API doesn't have a public news endpoint
  const mockNews = [
    {
      title: `${symbol} sees record profits in Q2, stock surges`,
      url: '#',
      source: 'Financial Times',
      imageUrl: 'https://placehold.co/600x400.png',
      publishedAt: '2024-07-21T10:00:00Z',
    },
    {
      title: `Analysts upgrade ${symbol} to 'Buy' on strong growth outlook`,
      url: '#',
      source: 'Bloomberg',
      imageUrl: 'https://placehold.co/600x400.png',
      publishedAt: '2024-07-21T09:30:00Z',
    },
    {
      title: `How ${symbol} is navigating the latest market trends`,
      url: '#',
      source: 'Reuters',
      imageUrl: 'https://placehold.co/600x400.png',
      publishedAt: '2024-07-20T15:45:00Z',
    },
     {
      title: `New product launch from ${symbol} could be a game-changer`,
      url: '#',
      source: 'MarketWatch',
      imageUrl: 'https://placehold.co/600x400.png',
      publishedAt: '2024-07-20T11:20:00Z',
    },
  ];

  return NextResponse.json({ data: mockNews });
}
