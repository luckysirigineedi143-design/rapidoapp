"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Bike, Car, History, Rocket, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Ride } from "@/components/app/HomePage";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { AppScreen } from "../page";


export default function RideHistoryPage({ navigateTo }: { navigateTo: (screen: AppScreen) => void }) {
  const [rides, setRides] = useState<Ride[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedRides = localStorage.getItem("rideHistory");
      if (storedRides) {
        setRides(JSON.parse(storedRides));
      }
    }
  }, []);

  const getServiceIcon = (service: string) => {
    switch (service) {
      case "Bike": return <Bike className="h-6 w-6 text-primary" />;
      case "Auto": return <Rocket className="h-6 w-6 text-primary" />;
      case "Cab": return <Car className="h-6 w-6 text-primary" />;
      default: return null;
    }
  };
  const captainPhoto = PlaceHolderImages.find(img => img.id === 'captain-photo');


  return (
    <div className="min-h-screen bg-secondary">
      <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-30 border-b">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={() => navigateTo('home')}>
                <ArrowLeft />
              </Button>
              <h1 className="text-xl font-bold">Ride History</h1>
            </div>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-8">
        {rides.length > 0 ? (
          <div className="space-y-4">
            {rides.map((ride, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-4 flex gap-4">
                   <div className="flex-shrink-0">
                       <Avatar className="h-16 w-16 border-2 border-primary">
                        {captainPhoto && <AvatarImage src={captainPhoto.imageUrl} alt={ride.captain.captainName} data-ai-hint={captainPhoto.imageHint} />}
                        <AvatarFallback>{ride.captain.captainName.charAt(0)}</AvatarFallback>
                      </Avatar>
                   </div>
                   <div className="flex-grow space-y-2">
                     <div className="flex justify-between items-start">
                        <div>
                             <p className="font-bold text-lg">{ride.captain.captainName}</p>
                             <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Star className="w-4 h-4 text-primary" fill="currentColor"/> {ride.captain.captainRating.toFixed(1)}
                             </div>
                        </div>
                        <div className="text-right">
                           <p className="font-bold text-lg">₹{ride.fare.toFixed(2)}</p>
                           <p className="text-xs text-muted-foreground">12 Jun 2024</p>
                        </div>

                     </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        {getServiceIcon(ride.service)}
                        <p>{ride.destination}</p>
                      </div>
                   </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center text-muted-foreground py-16">
            <History className="mx-auto h-16 w-16 mb-4" />
            <h3 className="text-xl font-semibold">No Rides Yet</h3>
            <p>Your past trips will appear here.</p>
          </div>
        )}
      </main>
    </div>
  );
}
