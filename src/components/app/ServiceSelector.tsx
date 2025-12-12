"use client";

import { Bike, Car, Rocket, User } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ServiceType } from "./HomePage";
import { Badge } from "../ui/badge";

interface ServiceSelectorProps {
  selectedService: ServiceType;
  onServiceChange: (service: ServiceType) => void;
}

const services: { name: ServiceType; icon: React.ElementType; description: string, eta: string; dropOff: string; price: string; fastest?: boolean }[] = [
  { name: "Bike", icon: Bike, description: "Quick Bike rides", eta: "8 mins away", dropOff: "Drop 11:25 am", price: "98", fastest: true },
  { name: "Auto", icon: Rocket, description: "Go anywhere rides", eta: "18 mins", dropOff: "Drop 11:37 am", price: "218" },
  { name: "Cab", icon: Car, description: "Comfortable sedans", eta: "12 mins", dropOff: "Drop 11:32 am", price: "250" },
];


export default function ServiceSelector({ selectedService, onServiceChange }: ServiceSelectorProps) {
  return (
    <div className="w-full space-y-2">
      {services.map((service, index) => (
        <button
          key={index}
          onClick={() => onServiceChange(service.name as ServiceType)}
          className={cn(
            "w-full rounded-lg border-2 p-3 text-left transition-all flex items-center gap-4",
            selectedService === service.name
              ? "border-primary bg-primary/10"
              : "border-transparent bg-secondary hover:border-primary/50"
          )}
        >
          <div className="w-16 h-16 bg-background rounded-md flex items-center justify-center">
            <service.icon className={cn("h-8 w-8", selectedService === service.name ? "text-primary" : "text-muted-foreground")} />
          </div>

          <div className="flex-grow">
            <div className="flex items-center gap-2">
                <p className="font-bold text-lg">{service.name}</p>
                <div className="flex items-center gap-1 text-sm">
                    <User className="w-4 h-4"/> 1
                </div>
                {service.fastest && <Badge variant="outline" className="bg-teal-100 text-teal-800 border-teal-300">FASTEST</Badge>}
            </div>
            <p className="text-sm text-muted-foreground">{service.description}</p>
            <p className="text-sm text-muted-foreground">{service.eta} <span className="text-xs">•</span> {service.dropOff}</p>
          </div>
          
          <p className="font-bold text-lg">₹{service.price}</p>

        </button>
      ))}
    </div>
  );
}
