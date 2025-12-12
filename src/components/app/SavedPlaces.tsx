"use client";
import { Home, Briefcase, Star } from 'lucide-react';

interface SavedPlacesProps {
    onSelect: (place: string) => void;
}

export default function SavedPlaces({ onSelect }: SavedPlacesProps) {
    const places = [
        { icon: Home, label: 'Home', address: '123, Sunshine Apartments, Bangalore' },
        { icon: Briefcase, label: 'Work', address: '456, Tech Park, Bangalore' },
    ];

    return (
        <div className="grid grid-cols-2 gap-4">
            {places.map(place => (
                 <button key={place.label} onClick={() => onSelect(place.address)} className="flex items-center gap-3 p-4 rounded-lg bg-secondary hover:bg-secondary/80 text-left">
                    <div className="bg-background p-2 rounded-full">
                       <place.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <p className="font-semibold">{place.label}</p>
                    </div>
                </button>
            ))}
        </div>
    );
}
