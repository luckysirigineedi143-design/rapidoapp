"use client";

import { useState } from "react";
import { Loader2, Menu, MapPin, User, ArrowLeft, Plus } from "lucide-react";

import MapPlaceholder from "./MapPlaceholder";
import BookingSheet from "./BookingSheet";
import RideStatus from "./RideStatus";
import type { MatchCaptainOutput } from "@/ai/flows/captain-matching";
import { Button } from "../ui/button";
import SearchOverlay from "./SearchOverlay";
import TripSummaryCard from "./TripSummaryCard";
import SideMenu from "./SideMenu";
import type { AppScreen } from "@/app/page";
import { Card } from "../ui/card";
import { cn } from "@/lib/utils";

type Stage = "idle" | "searching" | "reviewing_fare" | "finding_captain" | "on_ride" | "post_ride";
export type ServiceType = "Bike" | "Auto" | "Cab";
export type Ride = {
  service: ServiceType;
  destination: string;
  captain: MatchCaptainOutput;
  fare: number;
}

export default function HomePage({ navigateTo, onLogout }: { navigateTo: (screen: AppScreen) => void, onLogout: () => void }) {
  const [stage, setStage] = useState<Stage>("idle");
  const [destination, setDestination] = useState("");
  const [service, setService] = useState<ServiceType>("Bike");
  const [captainDetails, setCaptainDetails] = useState<MatchCaptainOutput | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [completedRides, setCompletedRides] = useState<Ride[]>([]);

  const handleDestinationSelect = (selectedDestination: string) => {
    setDestination(selectedDestination);
    setStage("reviewing_fare");
  };

  const handleBookingConfirmed = (details: MatchCaptainOutput) => {
    setCaptainDetails(details);
    setStage("on_ride");
  };

  const handleStartBooking = () => {
    setStage("finding_captain");
  };

  const handleRideComplete = () => {
    if (captainDetails) {
      const newRide = {
        service,
        destination,
        captain: captainDetails,
        fare: 120, // Dummy fare
      };
      const updatedRides = [newRide, ...completedRides];
      setCompletedRides(updatedRides);
      if (typeof window !== 'undefined') {
        localStorage.setItem('rideHistory', JSON.stringify(updatedRides));
      }
    }
    setStage("post_ride");
  };

  const handleNewRide = () => {
    setStage("idle");
    setDestination("");
    setCaptainDetails(null);
  };
  
  const handleBack = () => {
    if (stage === 'reviewing_fare') {
      setStage('searching');
    } else {
      setStage('idle');
    }
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-secondary md:flex md:items-center md:justify-center">
      <div className="relative h-full w-full md:max-w-sm md:h-[95vh] md:max-h-[800px] md:rounded-2xl md:shadow-2xl overflow-hidden bg-background flex flex-col">

        <SideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} navigateTo={navigateTo} onLogout={onLogout}/>

        <div className={cn("relative w-full transition-all duration-300", 
            stage === 'idle' || stage === 'searching' ? 'flex-grow' : 'h-[40%]'
        )}>
          <MapPlaceholder captainDetails={captainDetails} />
        </div>
        
        <div className={cn("absolute bottom-0 left-0 right-0 bg-background rounded-t-2xl shadow-2xl flex flex-col transition-all duration-300", 
            stage === 'idle' || stage === 'searching' ? 'h-[30%]' : 'h-[60%]'
        )}>
          {stage === 'idle' && (
              <div className="p-4 flex-grow flex flex-col justify-end">
                <Card 
                  className="p-4 flex items-center gap-4 cursor-pointer hover:bg-secondary/80 shadow-lg" 
                  onClick={() => setStage('searching')}>
                  <MapPin className="text-muted-foreground" size={20} />
                  <span className="text-lg text-muted-foreground">Where to?</span>
                </Card>
              </div>
          )}
          {stage === 'reviewing_fare' && (
            <BookingSheet
              service={service}
              onServiceChange={setService}
              onStartBooking={handleStartBooking}
              onBookingConfirmed={handleBookingConfirmed}
            />
          )}
        </div>

        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 z-10 p-4">
          {(stage === 'idle' || stage === 'searching') && (
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-card shadow-lg" onClick={() => setIsMenuOpen(true)}>
                  <Menu />
                </Button>
                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-card shadow-lg" onClick={() => navigateTo('profile')}>
                  <User />
                </Button>
              </div>
          )}
          {stage === 'reviewing_fare' && (
              <div className="flex items-center justify-between gap-2">
                  <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-card shadow-lg" onClick={handleBack}>
                      <ArrowLeft />
                  </Button>
                  <div className="flex-grow space-y-1">
                      <Card className="p-3">
                          <div className="flex items-center gap-2 text-sm">
                              <div className="h-2 w-2 rounded-full bg-green-500 ring-2 ring-green-500/30"></div>
                              <p className="truncate">16-2-35, Kalluvari Street, Palakollu</p>
                          </div>
                      </Card>
                      <Card className="p-3">
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin className="text-destructive" size={16}/>
                              <p className="truncate">{destination}</p>
                          </div>
                      </Card>
                  </div>
                  <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-card shadow-lg">
                      <Plus />
                  </Button>
              </div>
          )}
        </div>
        
        {/* Full screen overlays */}
        <SearchOverlay 
          isOpen={stage === 'searching'} 
          onClose={() => setStage('idle')}
          onDestinationSelect={handleDestinationSelect}
        />
        
        {(stage === 'finding_captain' || stage === 'on_ride' || stage === 'post_ride') && (
          <div className="absolute inset-0 z-20 flex flex-col justify-end bg-background/50 backdrop-blur-sm">
            {stage === 'finding_captain' ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                <Loader2 className="animate-spin text-primary" size={48} />
                <h2 className="text-2xl font-semibold">Finding your Captain...</h2>
                <p className="text-muted-foreground">Please wait while we match you with the best ride.</p>
              </div>
            ) : stage === 'on_ride' && captainDetails ? (
              <RideStatus captain={captainDetails} onRideComplete={handleRideComplete} />
            ) : stage === 'post_ride' && captainDetails && (
              <TripSummaryCard captain={captainDetails} fare={120} onNewRide={handleNewRide} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
