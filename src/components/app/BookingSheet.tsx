"use client";

import { matchCaptain } from "@/ai/flows/captain-matching";
import { useToast } from "@/hooks/use-toast";
import { Button } from "../ui/button";
import ServiceSelector from "./ServiceSelector";
import type { ServiceType } from "./HomePage";
import { CreditCard, Wallet } from "lucide-react";
import type { MatchCaptainOutput } from "@/ai/flows/captain-matching";

interface BookingSheetProps {
  service: ServiceType;
  onServiceChange: (service: ServiceType) => void;
  onStartBooking: () => void;
  onBookingConfirmed: (details: MatchCaptainOutput) => void;
}

export default function BookingSheet({ 
  service,
  onServiceChange,
  onStartBooking, 
  onBookingConfirmed
}: BookingSheetProps) {
  const { toast } = useToast();

  const handleBookNow = async () => {
    onStartBooking();
    try {
      const captain = await matchCaptain({
        riderLocation: { latitude: 12.9716, longitude: 77.5946 }, // Dummy location
        serviceType: service,
      });
      onBookingConfirmed(captain);
    } catch (error) {
      console.error("Failed to match captain:", error);
      toast({
        variant: "destructive",
        title: "Booking Failed",
        description: "Could not find a captain. Please try again.",
      });
    }
  };
  
  return (
    <div className="flex flex-col gap-4 p-4">
      <ServiceSelector selectedService={service} onServiceChange={onServiceChange} />

      <div className="flex justify-between items-center rounded-lg bg-secondary p-3">
        <div className="flex items-center gap-3">
            <Wallet className="text-primary"/>
            <span className="font-medium">Cash</span>
        </div>
         <Button variant="ghost" size="sm">Switch</Button>
      </div>

      <Button style={{height: '56px'}} className="w-full font-bold text-lg" onClick={handleBookNow}>
        Book {service}
      </Button>
    </div>
  );
}
