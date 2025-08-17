'use client';

import { useEffect, useState } from 'react';
import { StockChart, type FormattedChartData } from './stock-chart';
import { NewsList, type NewsArticle } from './news-list';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AlertCircle } from 'lucide-react';

interface StockDetailsProps {
  instrumentKey: string;
}

export function StockDetails({ instrumentKey }: StockDetailsProps) {
  const [chartData, setChartData] = useState<FormattedChartData[] | null>(null);
  const [news, setNews] = useState<NewsArticle[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const stockSymbol = instrumentKey.split('|')[0].replace('NSE_EQ:', '');

  useEffect(() => {
    async function fetchData() {
      if (!instrumentKey) return;
      setLoading(true);
      setError(null);
      setChartData(null);
      setNews(null);

      try {
        const [marketResponse, newsResponse] = await Promise.all([
          fetch(`/api/market-data/${encodeURIComponent(instrumentKey)}`),
          fetch(`/api/news/${stockSymbol}`),
        ]);

        if (!marketResponse.ok) throw new Error('Failed to fetch market data');
        if (!newsResponse.ok) throw new Error('Failed to fetch news');

        const marketData = await marketResponse.json();
        const newsData = await newsResponse.json();

        setChartData(marketData.data);
        setNews(newsData.data);
      } catch (err: any) {
        setError(err.message || 'An unexpected error occurred.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [instrumentKey, stockSymbol]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-1/4" />
        <Skeleton className="w-full h-[400px]" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
       <Alert variant="destructive" className="max-w-md mx-auto">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error fetching data for {stockSymbol}</AlertTitle>
          <AlertDescription>
            {error} Please try again or select another stock.
          </AlertDescription>
        </Alert>
    );
  }

  return (
    <div className="flex-1 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">{stockSymbol} Analysis</h1>
      <Card>
        <CardHeader>
          <CardTitle>Price Chart & Indicators</CardTitle>
        </CardHeader>
        <CardContent>
          {chartData && chartData.length > 0 ? (
            <StockChart data={chartData} />
          ) : (
             <p className="text-center text-muted-foreground">No chart data available for this instrument.</p>
          )}
        </CardContent>
      </Card>
      <NewsList news={news} />
    </div>
  );
}
