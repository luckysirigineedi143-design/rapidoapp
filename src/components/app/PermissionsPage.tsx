"use client";

import { Bell, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface PermissionsPageProps {
    onPermissionsGranted: () => void;
}

export default function PermissionsPage({ onPermissionsGranted }: PermissionsPageProps) {
    const { toast } = useToast();

    const handleEnableLocation = () => {
        toast({
            title: "Location Access",
            description: "Location permission has been enabled.",
        });
    };

    const handleEnableNotifications = () => {
        toast({
            title: "Notifications",
            description: "Notification permission has been enabled.",
        });
    };
    
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
            <main className="w-full max-w-md mx-auto space-y-8">
                <div className="text-center">
                    <h1 className="text-3xl font-bold">Enable Permissions</h1>
                    <p className="text-muted-foreground mt-2">We need these permissions to provide you the best ride experience</p>
                </div>

                <div className="space-y-4">
                    <Card>
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-full">
                                <MapPin className="w-6 h-6 text-primary" />
                            </div>
                            <div className="flex-grow">
                                <h3 className="font-semibold">Location Access</h3>
                                <p className="text-sm text-muted-foreground">Required to show nearby captains and track your ride</p>
                            </div>
                            <Button variant="outline" onClick={handleEnableLocation}>Enable Location</Button>
                        </CardContent>
                    </Card>

                     <Card>
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-full">
                                <Bell className="w-6 h-6 text-primary" />
                            </div>
                            <div className="flex-grow">
                                <h3 className="font-semibold">Notifications</h3>
                                <p className="text-sm text-muted-foreground">Stay updated about your ride status and captain arrival</p>
                            </div>
                            <Button variant="outline" onClick={handleEnableNotifications}>Enable Notifications</Button>
                        </CardContent>
                    </Card>
                </div>
                
                <div className="text-center space-y-2">
                    <Button size="lg" className="w-full" onClick={onPermissionsGranted}>
                        Enable Location to Continue
                    </Button>
                    <p className="text-xs text-muted-foreground">Location permission is required to use Rapido</p>
                </div>

            </main>
        </div>
    )
}
