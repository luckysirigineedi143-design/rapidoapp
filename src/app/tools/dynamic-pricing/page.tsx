"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { implementDynamicPricing } from "@/ai/flows/implement-dynamic-pricing";
import type { ImplementDynamicPricingOutput } from "@/ai/flows/implement-dynamic-pricing";

export default function DynamicPricingPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ImplementDynamicPricingOutput | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const input = {
      liveDemand: Number(formData.get("demand")) || 0,
      supply: Number(formData.get("supply")) || 0,
      weather: String(formData.get("weather")) || "Clear",
      events: String(formData.get("events")) || "None",
      baseFare: Number(formData.get("baseFare")) || 0,
    };

    try {
      const response = await implementDynamicPricing(input);
      setResult(response);
    } catch (error) {
      console.error("Dynamic pricing failed:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to calculate pricing. Please try again.",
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
                <h1 className="text-xl font-bold text-primary">Dynamic Pricing Engine</h1>
            </div>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Simulate Market Conditions</CardTitle>
              <CardDescription>Enter real-time data to see how the AI adjusts fares.</CardDescription>
            </CardHeader>
            <CardContent>
              <form id="pricing-form" onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="demand">Live Demand</Label>
                    <Input id="demand" name="demand" type="number" defaultValue="150" />
                  </div>
                  <div>
                    <Label htmlFor="supply">Available Supply</Label>
                    <Input id="supply" name="supply" type="number" defaultValue="100" />
                  </div>
                </div>
                <div>
                    <Label htmlFor="baseFare">Base Fare (₹)</Label>
                    <Input id="baseFare" name="baseFare" type="number" defaultValue="100" />
                </div>
                <div>
                  <Label htmlFor="weather">Weather Conditions</Label>
                  <Input id="weather" name="weather" defaultValue="Rainy" />
                </div>
                <div>
                  <Label htmlFor="events">Special Events</Label>
                  <Input id="events" name="events" defaultValue="Concert nearby" />
                </div>
              </form>
            </CardContent>
            <CardFooter>
              <Button type="submit" form="pricing-form" className="w-full" size="lg" disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin" /> : "Calculate Adjusted Fare"}
              </Button>
            </CardFooter>
          </Card>

          <div className="flex items-center justify-center">
            {isLoading ? (
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
            ) : result ? (
              <Card className="w-full bg-primary/10 border-primary border-2">
                <CardHeader className="items-center text-center">
                  <Zap className="h-12 w-12 text-primary" />
                  <CardTitle className="text-2xl">Surge Pricing Activated</CardTitle>
                   <CardDescription className="text-primary-foreground/80">{result.reason}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex justify-between items-baseline p-4 rounded-lg bg-background">
                     <p className="font-medium text-muted-foreground">Surge Multiplier</p>
                     <p className="text-3xl font-bold text-primary">{result.surgeMultiplier.toFixed(2)}x</p>
                   </div>
                   <div className="flex justify-between items-baseline p-4 rounded-lg bg-background">
                     <p className="font-medium text-muted-foreground">Adjusted Fare</p>
                     <p className="text-3xl font-bold text-primary">₹{result.adjustedFare.toFixed(2)}</p>
                   </div>
                </CardContent>
              </Card>
            ) : (
                <div className="text-center text-muted-foreground">
                    <Zap className="mx-auto h-16 w-16" />
                    <p>Results will be displayed here.</p>
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
