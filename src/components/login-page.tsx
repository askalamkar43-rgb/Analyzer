import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AppLogo } from '@/components/icons';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

interface LoginPageProps {
  error?: string;
}

export default function LoginPage({ error }: LoginPageProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center gap-3 mb-4">
            <AppLogo className="h-10 w-10 text-primary" />
            <CardTitle className="text-3xl font-bold">Upstox Analyzer</CardTitle>
          </div>
          <CardDescription className="text-lg">
            Your personal dashboard for analyzing your Upstox watchlist.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Authentication Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <p className="text-center text-muted-foreground">
            Connect your Upstox account to view your watchlist, analyze charts, and stay updated with the latest market news. This is a read-only application and will not place any trades.
          </p>
          <Button asChild className="w-full text-lg py-6">
            <Link href="/api/auth/upstox/login">Login with Upstox</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
