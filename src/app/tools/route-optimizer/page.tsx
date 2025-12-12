"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Loader2, Map, Route } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { optimizeRouteWithAi } from "@/ai/flows/optimize-route-with-ai";
import type { OptimizeRouteWithAiOutput } from "@/ai/flows/optimize-route-with-ai";

export default function RouteOptimizerPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OptimizeRouteWithAiOutput | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const start = formData.get("start") as string;
    const end = formData.get("end") as string;
    
    if (!start || !end) {
        toast({
            variant: "destructive",
            title: "Missing fields",
            description: "Please enter both start and end locations.",
        });
        setIsLoading(false);
        return;
    }

    try {
      const response = await optimizeRouteWithAi({ start, end });
      setResult(response);
    } catch (error) {
      console.error("Route optimization failed:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to optimize route. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-secondary">
      <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-30 border-b">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
                 <Button variant="ghost" size="icon" asChild>
                    <Link href="/"><ArrowLeft/></Link>
                </Button>
                <h1 className="text-xl font-bold text-primary">AI Route Optimizer</h1>
            </div>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Find the Fastest Route</CardTitle>
              <CardDescription>
                Let our AI find the best route, avoiding traffic and choke points.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form id="route-form" onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="start">Start Location</Label>
                  <Input id="start" name="start" placeholder="e.g., Koramangala, Bangalore" defaultValue="Koramangala, Bangalore" />
                </div>
                <div>
                  <Label htmlFor="end">End Location</Label>
                  <Input id="end" name="end" placeholder="e.g., Indiranagar, Bangalore" defaultValue="Indiranagar, Bangalore" />
                </div>
              </form>
            </CardContent>
            <CardFooter>
              <Button type="submit" form="route-form" className="w-full" size="lg" disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin" /> : "Optimize Route"}
              </Button>
            </CardFooter>
          </Card>

          <div className="flex items-center justify-center">
            {isLoading ? (
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
            ) : result ? (
              <Card className="w-full bg-primary/10 border-primary border-2">
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Route className="text-primary"/> Optimized Route</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>{result.optimizedRoute}</p>
                   <div className="flex items-center gap-2 text-lg font-semibold p-3 bg-background rounded-lg">
                    <Clock className="text-primary" />
                    <span>ETA: {result.estimatedTimeOfArrival}</span>
                  </div>
                </CardContent>
              </Card>
            ) : (
                <div className="text-center text-muted-foreground">
                    <Map className="mx-auto h-16 w-16" />
                    <p>Optimized route will be shown here.</p>
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
