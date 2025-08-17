'use client';
import React from 'react';
import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart } from 'recharts';
import type { CandlestickData } from '@/lib/upstox';

export type FormattedChartData = {
  date: string;
  price: number;
  volume: number;
  rsi?: number;
  macd?: number;
  signal?: number;
  histogram?: number;
};

interface StockChartProps {
  data: FormattedChartData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-x-4 gap-y-1">
          <p className="text-sm text-muted-foreground">Date</p>
          <p className="text-sm font-medium text-right">{label}</p>
          
          {payload.map((pld: any, index: number) => (
            <React.Fragment key={index}>
              <p className="text-sm" style={{ color: pld.color }}>{pld.name}</p>
              <p className="text-sm font-medium text-right" style={{ color: pld.color }}>
                {pld.value.toFixed(2)}
              </p>
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }
  return null;
};


export function StockChart({ data }: StockChartProps) {

  // Simple check for indicator data
  const hasRsi = data.some(d => d.rsi !== undefined);
  const hasMacd = data.some(d => d.macd !== undefined);

  return (
    <div className="w-full h-[600px] space-y-8">
      <div className="h-[50%]">
        <h3 className="text-lg font-semibold mb-2">Price and Volume</h3>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="left" orientation="left" stroke="hsl(var(--primary))" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--accent))" tick={{ fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Area yAxisId="left" type="monotone" dataKey="price" stroke="hsl(var(--primary))" fill="url(#colorPrice)" name="Price" />
            <Bar yAxisId="right" dataKey="volume" fill="hsl(var(--accent))" name="Volume" barSize={10} opacity={0.5} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      
      {hasRsi && (
        <div className="h-[20%]">
          <h3 className="text-lg font-semibold mb-2">RSI</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line type="monotone" dataKey="rsi" stroke="var(--chart-2)" name="RSI" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {hasMacd && (
        <div className="h-[20%]">
          <h3 className="text-lg font-semibold mb-2">MACD</h3>
           <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="histogram" name="Histogram" fill="hsl(var(--muted-foreground))" opacity={0.6}/>
              <Line type="monotone" dataKey="macd" stroke="var(--chart-4)" name="MACD" dot={false} />
              <Line type="monotone" dataKey="signal" stroke="var(--chart-5)" name="Signal" dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
