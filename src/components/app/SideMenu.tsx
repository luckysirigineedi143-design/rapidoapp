"use client";

import { History, Home, LogOut, Wallet, X, Route, Zap } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import type { AppScreen } from "@/app/page";
import Link from "next/link";
import { useFirebase } from "@/firebase";
import { signOut } from "firebase/auth";

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navigateTo: (screen: AppScreen) => void;
  onLogout: () => void;
}

const menuItems: { icon: React.ElementType, label: string, screen: AppScreen }[] = [
  { icon: Home, label: "Home", screen: "home" },
  { icon: History, label: "Ride History", screen: "history" },
  { icon: Wallet, label: "Wallet", screen: "wallet" },
];

const toolItems = [
    { icon: Route, label: "Route Optimizer", href: "/tools/route-optimizer"},
    { icon: Zap, label: "Dynamic Pricing", href: "/tools/dynamic-pricing"},
]

export default function SideMenu({ isOpen, onClose, navigateTo, onLogout }: SideMenuProps) {
  const { auth } = useFirebase();

  const handleNavigation = (screen: AppScreen) => {
    navigateTo(screen);
    onClose();
  };

  const handleLogout = () => {
    signOut(auth);
    onLogout();
    onClose();
  }

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/60 transition-opacity",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />
      {/* Menu */}
      <div
        className={cn(
          "fixed top-0 left-0 h-full w-80 bg-card text-card-foreground shadow-2xl z-50 transform transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
            <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-primary">RapidGo</h2>
                    <Button variant="ghost" size="icon" onClick={onClose}>
                        <X />
                    </Button>
                </div>
            
              <nav className="flex flex-col gap-4">
                {menuItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => handleNavigation(item.screen)}
                    className="flex items-center gap-4 p-3 rounded-lg text-lg font-medium hover:bg-secondary"
                  >
                    <item.icon className="text-primary" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>

              <div className="mt-8">
                <p className="px-3 text-sm font-semibold text-muted-foreground mb-2">Admin Tools</p>
                 <nav className="flex flex-col gap-4">
                    {toolItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={onClose}
                        className="flex items-center gap-4 p-3 rounded-lg text-lg font-medium hover:bg-secondary"
                      >
                        <item.icon className="text-primary" />
                        <span>{item.label}</span>
                      </Link>
                    ))}
                </nav>
              </div>

            </div>
            <div className="mt-auto p-6">
                <Button variant="outline" className="w-full justify-start text-lg h-12 gap-4" onClick={handleLogout}>
                    <LogOut className="text-destructive"/> Logout
                </Button>
            </div>
        </div>
      </div>
    </>
  );
}
