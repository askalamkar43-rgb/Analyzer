'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Newspaper } from 'lucide-react';

export interface NewsArticle {
  title: string;
  url: string;
  source: string;
  imageUrl: string;
  publishedAt: string;
}

interface NewsListProps {
  news: NewsArticle[] | null;
}

export function NewsList({ news }: NewsListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Related News</CardTitle>
      </CardHeader>
      <CardContent>
        {news && news.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.map((article, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader>
                  <div className="aspect-video relative mb-4">
                     <Image
                        src={article.imageUrl}
                        alt={article.title}
                        fill
                        className="rounded-t-lg object-cover"
                        data-ai-hint="stock market"
                      />
                  </div>
                  <CardTitle className="text-base leading-snug">{article.title}</CardTitle>
                   <CardDescription>{new Date(article.publishedAt).toLocaleDateString()} - {article.source}</CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto">
                  <Button asChild variant="secondary" className="w-full">
                    <a href={article.url} target="_blank" rel="noopener noreferrer">
                      Read More
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
             <Newspaper className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold">No News Available</h3>
            <p className="text-muted-foreground">There are no recent news articles for this stock.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
