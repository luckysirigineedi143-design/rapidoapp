"use client";

import { useState } from "react";
import { Loader2, Menu, MapPin, User } from "lucide-react";

import MapPlaceholder from "./MapPlaceholder";
import { Input } from "../ui/input";
import BookingSheet from "./BookingSheet";
import RideStatus from "./RideStatus";
import type { MatchCaptainOutput } from "@/ai/flows/captain-matching";
import { Button } from "../ui/button";
import SearchOverlay from "./SearchOverlay";
import TripSummaryCard from "./TripSummaryCard";
import SideMenu from "./SideMenu";
import type { AppScreen } from "@/app/page";

type Stage = "idle" | "searching" | "reviewing_fare" | "finding_captain" | "on_ride" | "post_ride";
export type ServiceType = "Bike" | "Auto" | "Cab";
export type Ride = {
  service: ServiceType;
  destination: string;
  captain: MatchCaptainOutput;
  fare: number;
}

export default function HomePage({ navigateTo }: { navigateTo: (screen: AppScreen) => void }) {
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
      setCompletedRides(prev => [newRide, ...prev]);
      // In a real app you would save this to a persistent store.
      // For now, we'll pass it via localStorage.
      if (typeof window !== 'undefined') {
        localStorage.setItem('rideHistory', JSON.stringify([newRide, ...completedRides]));
      }
    }
    setStage("post_ride");
  };

  const handleNewRide = () => {
    setStage("idle");
    setDestination("");
    setCaptainDetails(null);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden" style={{'--map-height': '75%'}}>
      <SideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} navigateTo={navigateTo}/>

      <div className="h-[var(--map-height)]">
        <MapPlaceholder captainDetails={captainDetails} />
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-[calc(100%-var(--map-height))] bg-background rounded-t-2xl shadow-2xl p-4 flex flex-col gap-4">
        {stage === 'idle' && (
           <div className="flex flex-col gap-4">
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                placeholder="Where to?"
                className="h-14 pl-12 text-lg shadow-md bg-secondary"
                onFocus={() => setStage('searching')}
                readOnly
              />
            </div>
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
        <div className="flex items-center justify-between">
           <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-card shadow-lg" onClick={() => setIsMenuOpen(true)}>
             <Menu />
          </Button>
           <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-card shadow-lg" onClick={() => navigateTo('profile')}>
             <User />
          </Button>
        </div>
      </div>
      
      {/* Full screen overlays */}
      <SearchOverlay 
        isOpen={stage === 'searching'} 
        onClose={() => setStage('idle')}
        onDestinationSelect={handleDestinationSelect}
      />
      
      {(stage === 'finding_captain' || stage === 'on_ride' || stage === 'post_ride') && (
        <div className="absolute bottom-0 left-0 right-0 z-20">
          {stage === 'finding_captain' ? (
            <div className="flex h-48 flex-col items-center justify-center gap-4 rounded-t-2xl bg-card p-6 text-center shadow-2xl">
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
  );
}
