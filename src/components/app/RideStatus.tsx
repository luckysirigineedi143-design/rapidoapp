"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Phone, ShieldAlert, Star } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { MatchCaptainOutput } from "@/ai/flows/captain-matching";
import { useEffect, useState } from "react";

interface RideStatusProps {
  captain: MatchCaptainOutput;
  onRideComplete: () => void;
}

export default function RideStatus({ captain, onRideComplete }: RideStatusProps) {
  const captainPhoto = PlaceHolderImages.find(img => img.id === 'captain-photo');

  const [verificationPin] = useState(Math.floor(1000 + Math.random() * 9000).toString());

  useEffect(() => {
    const timer = setTimeout(() => {
      onRideComplete();
    }, 15000); 
    return () => clearTimeout(timer);
  }, [onRideComplete]);

  return (
    <div className="flex-grow flex flex-col justify-end">
      <Card className="rounded-t-2xl border-t-4 border-primary">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground">Arriving in {captain.estimatedArrivalTime} min</p>
              <h2 className="text-2xl font-bold">{captain.captainName}</h2>
            </div>
            <Avatar className="h-16 w-16 border-2 border-primary">
              {captainPhoto && 
                <AvatarImage src={captainPhoto.imageUrl} alt={captain.captainName} data-ai-hint={captainPhoto.imageHint} />
              }
              <AvatarFallback>{captain.captainName.charAt(0)}</AvatarFallback>
            </Avatar>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-secondary p-3">
            <div className="flex items-center gap-2">
              <Star className="text-primary" fill="currentColor" size={20} />
              <span className="text-lg font-bold">{captain.captainRating.toFixed(1)}</span>
            </div>
            <div className="text-lg font-mono tracking-wider font-semibold rounded-md bg-background px-3 py-1">
              {captain.vehicleNumber}
            </div>
          </div>

          <div className="text-center space-y-2">
              <p className="text-muted-foreground">Share this PIN with your captain to start the ride</p>
              <p className="text-5xl font-bold tracking-[0.2em] text-primary">{verificationPin}</p>
          </div>
          
          <div className="grid grid-cols-3 gap-2">
              <Button variant="outline" size="lg" className="h-14">
                  <Phone /> <span className="ml-2 hidden sm:inline">Call</span>
              </Button>
              <Button variant="outline" size="lg" className="h-14">
                  <MessageCircle /> <span className="ml-2 hidden sm:inline">Chat</span>
              </Button>
              <Button variant="destructive" size="lg" className="h-14 bg-red-500 hover:bg-red-600 text-white">
                  <ShieldAlert /> <span className="ml-2 hidden sm:inline">SOS</span>
              </Button>
          </div>
          <Button variant="link" onClick={onRideComplete} className="w-full text-muted-foreground">Cancel Ride</Button>
        </CardContent>
      </Card>
    </div>
  );
}
