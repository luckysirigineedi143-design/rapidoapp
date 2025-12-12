"use client";

import { Bike, Car, Package, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ServiceType } from "./HomePage";

interface ServiceSelectorProps {
  selectedService: ServiceType;
  onServiceChange: (service: ServiceType) => void;
}

const services: { name: ServiceType | "Package"; icon: React.ElementType; eta: string; price: string; }[] = [
  { name: "Bike", icon: Bike, eta: "5 min", price: "₹45" },
  { name: "Auto", icon: Rocket, eta: "7 min", price: "₹80" },
  { name: "Cab", icon: Car, eta: "6 min", price: "₹120" },
  { name: "Package", icon: Package, eta: "8 min", price: "₹150" },
];


export default function ServiceSelector({ selectedService, onServiceChange }: ServiceSelectorProps) {
  return (
    <div className="w-full">
      <div className="flex w-full space-x-3 overflow-x-auto pb-2">
        {services.map((service, index) => (
          <button
            key={index}
            onClick={() => onServiceChange(service.name as ServiceType)}
            className={cn(
              "flex-shrink-0 rounded-lg border-2 p-3 text-left transition-all w-32",
              selectedService === service.name
                ? "border-primary bg-primary/10"
                : "border-border bg-card hover:border-primary/50"
            )}
          >
            <div className="flex items-center justify-between">
              <service.icon className={cn("h-6 w-6", selectedService === service.name && "text-primary")} />
               <p className="font-bold">{service.price}</p>
            </div>
            <p className="mt-2 font-semibold">{service.name}</p>
            <p className="text-xs text-muted-foreground">{service.eta}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
