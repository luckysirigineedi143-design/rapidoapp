"use client";

import type { AppScreen, UserProfile } from "@/app/page";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  HelpCircle,
  CreditCard,
  Shield,
  Gift,
  Award,
  Ticket,
  Circle,
  Bell,
  ChevronRight,
  User,
  Star,
  History,
  Wallet,
  Home,
  LogOut,
  Edit,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useFirebase } from "@/firebase";
import { signOut } from "firebase/auth";


const menuItems = [
  { icon: HelpCircle, label: "Help" },
  { icon: CreditCard, label: "Payment" },
  { icon: Shield, label: "Safety" },
  { icon: Gift, label: "Refer and Earn", subtitle: "Get ₹50" },
  { icon: Award, label: "My Rewards" },
  { icon: Ticket, label: "Power Pass" },
  { icon: Circle, label: "Rapido Coins" },
  { icon: Bell, label: "Notifications" },
];

const bottomNavItems: { icon: React.ElementType; label: string; screen: AppScreen }[] = [
  { icon: Home, label: "Home", screen: "home" },
  { icon: History, label: "History", screen: "history" },
  { icon: Wallet, label: "Wallet", screen: "wallet" },
  { icon: User, label: "Profile", screen: "profile" },
];

export default function ProfilePage({
  navigateTo,
  user,
  onLogout,
}: {
  navigateTo: (screen: AppScreen) => void;
  user: UserProfile | null;
  onLogout: () => void;
}) {
  const { auth } = useFirebase();
  
  const handleLogoutClick = () => {
    signOut(auth);
    onLogout();
  }

  return (
    <div className="min-h-screen bg-secondary flex flex-col">
      <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-30">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center">
            <h1 className="text-2xl font-bold">Profile</h1>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 space-y-4">
        <Card>
          <CardContent className="p-0">
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center bg-secondary">
                  <User className="w-6 h-6 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-bold">{user?.name || 'Guest User'}</p>
                  <p className="text-sm text-muted-foreground">{user?.phone || 'N/A'}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon">
                <Edit className="text-muted-foreground" />
              </Button>
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-400" fill="currentColor" />
                </div>
                <p className="font-bold">4.58 My Rating</p>
              </div>
              <ChevronRight className="text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            {menuItems.map((item, index) => (
              <div
                key={item.label}
                className={cn("flex items-center justify-between p-4",
                  index < menuItems.length - 1 ? "border-b" : ""
                )}
              >
                <div className="flex items-center gap-4">
                  <item.icon className="w-6 h-6 text-muted-foreground" />
                  <div>
                    <p>{item.label}</p>
                    {item.subtitle && (
                      <p className="text-sm text-muted-foreground">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                </div>
                <ChevronRight className="text-muted-foreground" />
              </div>
            ))}
          </CardContent>
        </Card>
        
        <div className="pt-4">
            <Button variant="outline" className="w-full justify-center h-12 gap-4 text-destructive hover:text-destructive" onClick={handleLogoutClick}>
                <LogOut/> Logout
            </Button>
        </div>
      </main>

      <footer className="sticky bottom-0 bg-background border-t">
        <div className="flex justify-around items-center h-16">
          {bottomNavItems.map((item) => (
            <Button
              key={item.label}
              variant="ghost"
              className={cn(`flex flex-col h-full justify-center items-center gap-1 rounded-none w-full`,
                item.screen === "profile" ? "text-primary" : "text-muted-foreground"
              )}
              onClick={() => navigateTo(item.screen)}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs">{item.label}</span>
            </Button>
          ))}
        </div>
      </footer>
    </div>
  );
}
