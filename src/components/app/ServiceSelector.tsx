"use client";

import { Bike, Car, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ServiceType } from "./HomePage";
import { Button } from "../ui/button";

interface ServiceSelectorProps {
  selectedService: ServiceType;
  onServiceChange: (service: ServiceType) => void;
}

const services: { name: ServiceType; icon: React.ElementType; eta: string; price: string; }[] = [
  { name: "Bike", icon: Bike, eta: "5 min", price: "₹45" },
  { name: "Auto", icon: Rocket, eta: "7 min", price: "₹80" },
  { name: "Cab", icon: Car, eta: "6 min", price: "₹120" },
  { name: "Cab", icon: Car, eta: "8 min", price: "₹150" },
];


export default function ServiceSelector({ selectedService, onServiceChange }: ServiceSelectorProps) {
  return (
    <div className="w-full">
      <div className="flex w-full space-x-3 overflow-x-auto pb-2">
        {services.map((service, index) => (
          <button
            key={index}
            onClick={() => onServiceChange(service.name)}
            className={cn(
              "flex-shrink-0 rounded-lg border-2 p-4 text-left transition-all w-32",
              selectedService === service.name
                ? "border-primary bg-primary/10"
                : "border-border bg-card hover:border-primary/50"
            )}
          >
            <div className="flex items-start justify-between">
              <service.icon className="h-6 w-6" />
              <div className="text-right">
                <p className="font-bold">{service.price}</p>
                <p className="text-xs text-muted-foreground">{service.eta}</p>
              </div>
            </div>
            <p className="mt-2 font-semibold">{service.name}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
