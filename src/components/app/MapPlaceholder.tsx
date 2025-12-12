"use client";

import { cn } from "@/lib/utils";
import { User, Navigation } from "lucide-react";
import type { MatchCaptainOutput } from "@/ai/flows/captain-matching";

interface MapPlaceholderProps {
  captainDetails: MatchCaptainOutput | null;
}

export default function MapPlaceholder({ captainDetails }: MapPlaceholderProps) {
  return (
    <div className="absolute inset-0 h-full w-full bg-secondary">
      {/* This is a visual placeholder for a map. */}
      <div className="h-full w-full opacity-30" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23a0a0a0\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'}}></div>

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
          "absolute transition-all duration-1000 ease-in-out",
          "top-[calc(50%-4rem)] left-[calc(50%+4rem)]" // Example position
        )}>
          <div className="relative rounded-full bg-card p-2 shadow-lg">
            <Navigation className="h-6 w-6 -rotate-45 text-foreground" />
          </div>
        </div>
      )}
    </div>
  );
}
