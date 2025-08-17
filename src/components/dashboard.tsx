'use client';

import type { UserProfile, Watchlist } from '@/lib/upstox';
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import Link from 'next/link';
import { AppLogo } from './icons';
import { StockDetails } from './stock-details';
import { LogOut, Newspaper, LineChart } from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
  initialWatchlist: Watchlist;
}

export function Dashboard({ user, initialWatchlist }: DashboardProps) {
  const [selectedInstrument, setSelectedInstrument] = useState<string | null>(null);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <AppLogo className="h-6 w-6 text-primary" />
              <span className="">Upstox Analyzer</span>
            </Link>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              <h3 className="my-2 px-2 text-lg font-semibold tracking-tight">{initialWatchlist.name}</h3>
              <ScrollArea className="h-[calc(100vh-200px)]">
                {initialWatchlist.instrument_keys.map((instrumentKey) => (
                  <Button
                    key={instrumentKey}
                    variant={selectedInstrument === instrumentKey ? 'secondary' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => setSelectedInstrument(instrumentKey)}
                  >
                    {instrumentKey.split('|')[0].replace('NSE_EQ:', '')}
                  </Button>
                ))}
              </ScrollArea>
            </nav>
          </div>
          <div className="mt-auto p-4 border-t">
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.user_name}`} />
                <AvatarFallback>{getInitials(user.user_name)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{user.user_name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
              <Button variant="ghost" size="icon" className="ml-auto" asChild>
                <Link href="/api/auth/logout" aria-label="Logout">
                  <LogOut className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
      <main className="flex flex-col p-4 sm:p-6 bg-muted/40">
        {selectedInstrument ? (
          <StockDetails instrumentKey={selectedInstrument} />
        ) : (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
            <div className="flex flex-col items-center gap-2 text-center">
              <LineChart className="h-16 w-16 text-muted-foreground" />
              <h3 className="text-2xl font-bold tracking-tight">Select a stock</h3>
              <p className="text-sm text-muted-foreground">Choose a stock from your watchlist to see its chart and details.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
