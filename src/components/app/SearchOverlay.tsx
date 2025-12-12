"use client";

import { ArrowLeft, X } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import SavedPlaces from "./SavedPlaces";

interface SearchOverlayProps {
    isOpen: boolean;
    onClose: () => void;
    onDestinationSelect: (destination: string) => void;
}

export default function SearchOverlay({ isOpen, onClose, onDestinationSelect }: SearchOverlayProps) {
    if (!isOpen) return null;

    const handleRecentSearchClick = (destination: string) => {
        onDestinationSelect(destination);
    };

    return (
        <div className="fixed inset-0 z-50 bg-background animate-in fade-in-0">
            <div className="container mx-auto p-4">
                <div className="flex items-center gap-2 mb-4">
                    <Button variant="ghost" size="icon" onClick={onClose}>
                        <ArrowLeft />
                    </Button>
                    <div className="relative flex-grow">
                         <Input 
                            placeholder="Enter destination"
                            className="h-14 text-lg bg-secondary"
                            autoFocus
                         />
                         <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2">
                            <X size={20} />
                         </Button>
                    </div>
                </div>

                <SavedPlaces onSelect={handleRecentSearchClick}/>

                <div className="mt-4">
                    <h3 className="font-semibold mb-2 text-muted-foreground">Recent Searches</h3>
                    <div className="flex flex-col gap-2">
                        <button onClick={() => handleRecentSearchClick("Indiranagar, Bangalore")} className="text-left p-2 rounded-md hover:bg-secondary">
                            Indiranagar, Bangalore
                        </button>
                         <button onClick={() => handleRecentSearchClick("Koramangala, Bangalore")} className="text-left p-2 rounded-md hover:bg-secondary">
                            Koramangala, Bangalore
                        </button>
                         <button onClick={() => handleRecentSearchClick("MG Road, Bangalore")} className="text-left p-2 rounded-md hover:bg-secondary">
                            MG Road, Bangalore
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
