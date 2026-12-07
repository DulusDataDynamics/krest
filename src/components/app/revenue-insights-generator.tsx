'use client';

import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Lightbulb, TrendingUp, Target, Loader2, RefreshCw } from 'lucide-react';
import type { Invoice, Client } from '@/lib/types';
import { getRevenueInsights } from '@/lib/actions';
import { GenerateRevenueInsightsOutput } from '@/ai/flows/generate-revenue-insights';
import { Badge } from '@/components/ui/badge';

interface RevenueInsightsGeneratorProps {
    invoices: Invoice[];
    clients: Client[];
}

export function RevenueInsightsGenerator({ invoices, clients }: RevenueInsightsGeneratorProps) {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<GenerateRevenueInsightsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateInsights = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getRevenueInsights(invoices, clients);
      if (result.success) {
        setInsights(result.insights);
      } else {
        setError(result.error || 'Failed to generate insights.');
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="overflow-hidden border-none bg-secondary text-secondary-foreground shadow-2xl">
      <CardHeader className="bg-primary text-primary-foreground">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
               <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-xl font-black uppercase tracking-tight">AI Financial Analyst</CardTitle>
              <CardDescription className="text-primary-foreground/70">Performance summary and growth strategies.</CardDescription>
            </div>
          </div>
          {insights && (
             <Button 
                variant="ghost" 
                size="sm" 
                onClick={generateInsights} 
                disabled={loading}
                className="text-white hover:bg-white/10"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
             </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {!insights ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
            <Lightbulb className="mb-4 h-12 w-12 text-primary/30" />
            <h3 className="text-2xl font-black uppercase tracking-tighter">Ready for Analysis?</h3>
            <p className="mx-auto mb-8 max-w-sm text-secondary-foreground/60">
              Our AI will analyze your sales history, revenue trends, and client behavior to give you a detailed business health report.
            </p>
            <Button 
              size="lg" 
              onClick={generateInsights} 
              disabled={loading}
              className="rounded-full px-12 font-black uppercase tracking-widest shadow-xl shadow-primary/20"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing Data...
                </>
              ) : (
                'Generate Summary'
              )}
            </Button>
            {error && <p className="mt-4 text-sm text-destructive font-bold">{error}</p>}
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2 rounded-2xl bg-background/50 p-6 border border-white/10">
                    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Total Revenue</p>
                    <p className="text-4xl font-black text-primary">R {insights.totalRevenue.toLocaleString()}</p>
                </div>
                <div className="space-y-2 rounded-2xl bg-background/50 p-6 border border-white/10">
                    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Best Month</p>
                    <p className="text-3xl font-black uppercase">{insights.bestMonth}</p>
                </div>
                <div className="space-y-2 rounded-2xl bg-background/50 p-6 border border-white/10">
                    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Top Product</p>
                    <div className="flex flex-wrap gap-2">
                        {insights.topProducts.map((p, i) => (
                             <Badge key={i} variant="outline" className="bg-primary/10 text-primary border-primary/20 font-bold uppercase">{p}</Badge>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        <h4 className="font-black uppercase tracking-tight text-lg">Financial Performance</h4>
                    </div>
                    <p className="text-secondary-foreground/70 leading-relaxed font-medium">
                        {insights.revenueTrend}
                    </p>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Target className="h-5 w-5 text-primary" />
                        <h4 className="font-black uppercase tracking-tight text-lg">Forecast & Actions</h4>
                    </div>
                    <div className="space-y-4">
                         <p className="text-secondary-foreground/70 leading-relaxed font-medium">
                            <strong className="text-foreground">Prediction:</strong> {insights.predictions}
                        </p>
                        <div className="rounded-xl bg-primary/5 p-4 border border-primary/10 italic">
                             <strong className="text-primary not-italic uppercase tracking-widest text-xs block mb-1">Recommended Move</strong>
                             {insights.actions}
                        </div>
                    </div>
                </div>
            </div>
          </div>
        )}
      </CardContent>
      {insights && (
        <CardFooter className="bg-background/20 px-6 py-4 border-t border-white/5">
            <p className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">
                Analysis generated on {new Date().toLocaleDateString()} • Powered by KREST Intelligence
            </p>
        </CardFooter>
      )}
    </Card>
  );
}
