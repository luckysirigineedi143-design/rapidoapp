"use client";

import { matchCaptain } from "@/ai/flows/captain-matching";
import { useToast } from "@/hooks/use-toast";
import { Button } from "../ui/button";
import ServiceSelector from "./ServiceSelector";
import type { ServiceType } from "./HomePage";
import { ChevronRight, Percent, Info, Wallet } from "lucide-react";
import type { MatchCaptainOutput } from "@/ai/flows/captain-matching";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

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
    <div className="flex flex-col h-full p-4 gap-4">
      <Alert className="bg-yellow-100 dark:bg-yellow-900/30 border-yellow-500/50 text-yellow-900 dark:text-yellow-300">
        <Info className="h-4 w-4 !text-yellow-600 dark:!text-yellow-400" />
        <AlertDescription>
          Previous balance of ₹27 will be added to final fare
        </AlertDescription>
      </Alert>
      
      <div className="flex-grow overflow-y-auto">
        <ServiceSelector selectedService={service} onServiceChange={onServiceChange} />
      </div>

      <div className="flex justify-between items-center rounded-lg bg-secondary p-3">
        <div className="flex items-center gap-3">
            <Wallet className="text-primary"/>
            <span className="font-medium">Cash</span>
        </div>
         <Button variant="ghost" size="sm">
            <ChevronRight/>
         </Button>
      </div>
      <div className="flex justify-between items-center rounded-lg bg-secondary p-3">
        <div className="flex items-center gap-3">
            <Percent className="text-primary"/>
            <span className="font-medium">Offers</span>
        </div>
         <Button variant="ghost" size="sm">
            <ChevronRight/>
         </Button>
      </div>

      <Button size="xl" className="w-full font-bold text-lg" onClick={handleBookNow}>
        Book {service}
      </Button>
    </div>
  );
}
