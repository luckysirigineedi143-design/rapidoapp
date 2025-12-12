"use client";

import { useState } from "react";
import { Bike, Car, Loader2, MapPin, Rocket, User } from "lucide-react";

import MapPlaceholder from "./MapPlaceholder";
import ServiceSelector from "./ServiceSelector";
import { Input } from "../ui/input";
import { Sheet, SheetContent } from "../ui/sheet";
import BookingSheet from "./BookingSheet";
import RideStatus from "./RideStatus";
import type { MatchCaptainOutput } from "@/ai/flows/captain-matching";
import { Button } from "../ui/button";

type Stage = "idle" | "reviewing_fare" | "finding_captain" | "on_ride";
export type ServiceType = "Bike" | "Auto" | "Cab";

export default function HomePage() {
  const [stage, setStage] = useState<Stage>("idle");
  const [destination, setDestination] = useState("");
  const [service, setService] = useState<ServiceType>("Bike");
  const [captainDetails, setCaptainDetails] = useState<MatchCaptainOutput | null>(null);

  const handleDestinationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (destination.trim()) {
      setStage("reviewing_fare");
    }
  };

  const handleBookingConfirmed = (details: MatchCaptainOutput) => {
    setCaptainDetails(details);
    setStage("on_ride");
  };

  const handleStartBooking = () => {
    setStage("finding_captain");
  };

  const handleCancel = () => {
    setStage("idle");
    setDestination("");
    setCaptainDetails(null);
  };
  
  const handleNewRide = () => {
    handleCancel();
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <MapPlaceholder captainDetails={captainDetails} />

      {/* Top Section */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-background/80 via-background/40 to-transparent p-4 pb-8">
        <div className="flex items-center gap-4">
          <form onSubmit={handleDestinationSubmit} className="flex-grow">
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                placeholder="Where to?"
                className="h-14 pl-12 text-lg shadow-lg"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                disabled={stage !== 'idle'}
              />
            </div>
          </form>
          <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-card shadow-lg">
             <User />
          </Button>
        </div>
      </div>

      {/* Booking Sheet */}
      <Sheet open={stage === "reviewing_fare"} onOpenChange={(open) => !open && handleCancel()}>
        <SheetContent side="bottom" className="rounded-t-2xl p-0">
          <BookingSheet
            service={service}
            onServiceChange={setService}
            onStartBooking={handleStartBooking}
            onBookingConfirmed={handleBookingConfirmed}
          />
        </SheetContent>
      </Sheet>
      
      {/* Loading & Ride Status */}
      {(stage === 'finding_captain' || stage === 'on_ride') && (
        <div className="absolute bottom-0 left-0 right-0 z-20">
          {stage === 'finding_captain' ? (
            <div className="flex h-48 flex-col items-center justify-center gap-4 rounded-t-2xl bg-card p-6 text-center shadow-2xl">
              <Loader2 className="animate-spin text-primary" size={48} />
              <h2 className="text-2xl font-semibold">Finding your Captain...</h2>
              <p className="text-muted-foreground">Please wait while we match you with the best ride.</p>
            </div>
          ) : captainDetails && (
            <RideStatus captain={captainDetails} onNewRide={handleNewRide} />
          )}
        </div>
      )}
    </div>
  );
}
