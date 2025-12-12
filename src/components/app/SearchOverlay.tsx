"use client";

import { ArrowLeft, X, Clock, MapPin } from "lucide-react";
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

                <div className="space-y-4">
                     <Card className="p-3 shadow-lg">
                        <div className="flex items-center gap-2 text-sm">
                            <div className="h-2 w-2 rounded-full bg-green-500 ring-2 ring-green-500/30"></div>
                            <p className="truncate">16-2-35, Kalluvari Street, Palakollu</p>
                        </div>
                    </Card>
                     <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-destructive" size={20}/>
                         <Input 
                            placeholder="Search for your destination"
                            className="h-14 text-lg bg-secondary pl-10"
                            autoFocus
                         />
                         <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2">
                            <X size={20} />
                         </Button>
                    </div>
                </div>
                
                <div className="py-4">
                    <SavedPlaces onSelect={handleRecentSearchClick}/>
                </div>

                <Separator />

                <div className="mt-4 flex-grow overflow-y-auto">
                    <p className="text-sm font-semibold text-muted-foreground mb-2 px-4">Recent Searches</p>
                    <div className="flex flex-col">
                        <button onClick={() => handleRecentSearchClick("Indiranagar, Bangalore")} className="text-left p-4 rounded-md hover:bg-secondary flex items-start gap-4 w-full">
                            <Clock className="w-6 h-6 text-muted-foreground mt-1"/>
                            <div>
                                <p className="font-medium">Indiranagar, Bangalore</p>
                                <p className="text-sm text-muted-foreground">Bengaluru, Karnataka, India</p>
                            </div>
                        </button>
                        <Separator />
                         <button onClick={() => handleRecentSearchClick("Koramangala, Bangalore")} className="text-left p-4 rounded-md hover:bg-secondary flex items-start gap-4 w-full">
                            <Clock className="w-6 h-6 text-muted-foreground mt-1"/>
                            <div>
                                <p className="font-medium">Koramangala, Bangalore</p>
                                <p className="text-sm text-muted-foreground">Bengaluru, Karnataka, India</p>
                            </div>
                        </button>
                        <Separator />
                         <button onClick={() => handleRecentSearchClick("MG Road, Bangalore")} className="text-left p-4 rounded-md hover:bg-secondary flex items-start gap-4 w-full">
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
