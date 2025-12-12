"use client";

import { ArrowLeft, X, Clock } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import SavedPlaces from "./SavedPlaces";
import { Card } from "../ui/card";
import { Separator } from "../ui/separator";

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
            <div className="container mx-auto p-4 flex flex-col h-full">
                <div className="flex items-center gap-2 mb-4">
                    <Button variant="ghost" size="icon" onClick={onClose}>
                        <ArrowLeft />
                    </Button>
                    <h2 className="text-xl font-semibold">Set destination</h2>
                </div>

                <div className="relative flex-grow-0">
                     <Input 
                        placeholder="Search for your destination"
                        className="h-14 text-lg bg-secondary"
                        autoFocus
                     />
                     <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2">
                        <X size={20} />
                     </Button>
                </div>
                
                <div className="py-4">
                    <SavedPlaces onSelect={handleRecentSearchClick}/>
                </div>

                <Separator />

                <div className="mt-4 flex-grow">
                    <div className="flex flex-col gap-2">
                        <button onClick={() => handleRecentSearchClick("Indiranagar, Bangalore")} className="text-left p-4 rounded-md hover:bg-secondary flex items-start gap-4">
                            <Clock className="w-6 h-6 text-muted-foreground mt-1"/>
                            <div>
                                <p className="font-medium">Indiranagar, Bangalore</p>
                                <p className="text-sm text-muted-foreground">Bengaluru, Karnataka, India</p>
                            </div>
                        </button>
                        <Separator />
                         <button onClick={() => handleRecentSearchClick("Koramangala, Bangalore")} className="text-left p-4 rounded-md hover:bg-secondary flex items-start gap-4">
                            <Clock className="w-6 h-6 text-muted-foreground mt-1"/>
                            <div>
                                <p className="font-medium">Koramangala, Bangalore</p>
                                <p className="text-sm text-muted-foreground">Bengaluru, Karnataka, India</p>
                            </div>
                        </button>
                        <Separator />
                         <button onClick={() => handleRecentSearchClick("MG Road, Bangalore")} className="text-left p-4 rounded-md hover:bg-secondary flex items-start gap-4">
                            <Clock className="w-6 h-6 text-muted-foreground mt-1"/>
                            <div>
                                <p className="font-medium">MG Road, Bangalore</p>
                                <p className="text-sm text-muted-foreground">Bengaluru, Karnataka, India</p>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
