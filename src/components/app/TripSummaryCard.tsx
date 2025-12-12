"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MatchCaptainOutput } from '@/ai/flows/captain-matching';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface TripSummaryCardProps {
  captain: MatchCaptainOutput;
  fare: number;
  onNewRide: () => void;
}

const feedbackOptions = ["Polite", "Good Helmet", "Smooth Ride", "Followed Instructions"];

export default function TripSummaryCard({ captain, fare, onNewRide }: TripSummaryCardProps) {
  const [rating, setRating] = useState(0);
  const [selectedFeedback, setSelectedFeedback] = useState<string[]>([]);
  const captainPhoto = PlaceHolderImages.find(img => img.id === 'captain-photo');

  const toggleFeedback = (feedback: string) => {
    setSelectedFeedback(prev => 
      prev.includes(feedback) 
        ? prev.filter(f => f !== feedback)
        : [...prev, feedback]
    );
  };

  return (
    <div className="flex-grow flex flex-col justify-end">
      <Card className="rounded-t-2xl border-t-4 border-primary">
        <CardHeader className="items-center text-center">
          <CardTitle className="text-2xl">Trip Complete</CardTitle>
          <p className="text-4xl font-bold">₹{fare.toFixed(2)}</p>
          <p className="text-muted-foreground">Payment: Cash</p>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
          <div className="flex flex-col items-center gap-2">
              <Avatar className="h-20 w-20 border-2 border-primary">
                  {captainPhoto && <AvatarImage src={captainPhoto.imageUrl} alt={captain.captainName} data-ai-hint={captainPhoto.imageHint} />}
                  <AvatarFallback>{captain.captainName.charAt(0)}</AvatarFallback>
              </Avatar>
              <p className="font-semibold">Rate your captain</p>
              <p className="text-muted-foreground -mt-2">{captain.captainName}</p>
          </div>

          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={star} onClick={() => setRating(star)}>
                <Star
                  className={cn("h-10 w-10 transition-colors", rating >= star ? "text-primary" : "text-muted-foreground/30")}
                  fill={rating >= star ? "currentColor" : "none"}
                />
              </button>
            ))}
          </div>

          {rating > 0 && (
            <div className="flex flex-wrap justify-center gap-2">
              {feedbackOptions.map((feedback) => (
                <Button
                  key={feedback}
                  variant={selectedFeedback.includes(feedback) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleFeedback(feedback)}
                  className="rounded-full"
                >
                  {feedback}
                </Button>
              ))}
            </div>
          )}

          <Button size="xl" className="w-full font-bold text-lg" onClick={onNewRide}>
            Submit Rating
          </Button>
          <Button variant="link" onClick={onNewRide} className="w-full text-sm">Book Another Ride</Button>
        </CardContent>
      </Card>
    </div>
  );
}
