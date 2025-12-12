"use client";

import { cn } from "@/lib/utils";
import { User, Navigation } from "lucide-react";
import type { MatchCaptainOutput } from "@/ai/flows/captain-matching";
import { useEffect, useState } from "react";

interface MapPlaceholderProps {
  captainDetails: MatchCaptainOutput | null;
}

export default function MapPlaceholder({ captainDetails }: MapPlaceholderProps) {
    const [captainPosition, setCaptainPosition] = useState({ top: 'calc(50% - 4rem)', left: 'calc(50% + 4rem)' });

    useEffect(() => {
        if (captainDetails) {
            const interval = setInterval(() => {
                // Simulate captain moving closer
                setCaptainPosition(prev => {
                    const topNum = parseFloat(prev.top.match(/-?\d+\.?\d*/)?.[0] || '0');
                    const leftNum = parseFloat(prev.left.match(/-?\d+\.?\d*/)?.[0] || '0');

                    // Move towards center (50%)
                    const newTop = 50 + (topNum - 50) * 0.9;
                    const newLeft = 50 + (leftNum - 50) * 0.9;
                    
                    if (Math.abs(newTop - 50) < 1 && Math.abs(newLeft - 50) < 1) {
                         clearInterval(interval);
                         return { top: '50%', left: '50%'};
                    }

                    return { top: `${newTop}%`, left: `${newLeft}%` };
                });
            }, 3000); // Update every 3 seconds
            return () => clearInterval(interval);
        } else {
            // Reset position when there are no captain details
            setCaptainPosition({ top: 'calc(50% - 4rem)', left: 'calc(50% + 4rem)' });
        }
    }, [captainDetails]);


  return (
    <div className="absolute inset-0 h-full w-full bg-secondary">
      {/* This is a visual placeholder for a map. */}
      <div className="h-full w-full opacity-30" style={{backgroundImage: 'url("https://wahooaux.com/wp-content/uploads/2023/11/map-placeholder.jpg")', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>

      {/* User Location Marker */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="h-6 w-6 animate-ping rounded-full bg-primary/50"></div>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="h-4 w-4 rounded-full bg-primary ring-4 ring-background"></div>
          </div>
        </div>
      </div>
      
      {/* Captain Location Marker */}
      {captainDetails && (
         <div className={cn(
          "absolute transition-all duration-1000 ease-in-out -translate-x-1/2 -translate-y-1/2",
        )}
        style={{top: captainPosition.top, left: captainPosition.left}}
        >
          <div className="relative rounded-full bg-card p-2 shadow-lg">
            <Navigation className="h-6 w-6 -rotate-45 text-foreground" />
          </div>
        </div>
      )}
    </div>
  );
}
