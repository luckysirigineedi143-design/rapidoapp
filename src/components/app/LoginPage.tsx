"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Bike, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Label } from '../ui/label';
import type { User } from '@/app/page';

interface LoginPageProps {
  onLoginSuccess: (user: User) => void;
}

export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const [view, setView] = useState<'splash' | 'login'>('splash');
  const [step, setStep] = useState<'number' | 'otp' | 'details'>('number');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const timer = setTimeout(() => {
      setView('login');
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length !== 10) {
      toast({
        variant: "destructive",
        title: "Invalid Phone Number",
        description: "Please enter a valid 10-digit phone number.",
      });
      return;
    }
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    setStep('otp');
    toast({
        title: "OTP Sent",
        description: "An OTP has been sent to your mobile number.",
    });
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== '1234') { // Dummy OTP
      toast({
        variant: "destructive",
        title: "Invalid OTP",
        description: "The OTP you entered is incorrect.",
      });
      return;
    }
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    setStep('details');
  };
  
  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
     if (!fullName || !email) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please enter your name and email.",
      });
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess({
        name: fullName,
        email: email,
        phone: phoneNumber
      });
    }, 1000);
  };


  const renderForm = () => {
    switch (step) {
      case 'number':
        return (
          <form onSubmit={handleSendOtp} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium text-foreground/80">
                Enter your mobile number
              </label>
              <div className="flex items-center gap-2">
                <span className="p-3 rounded-md bg-secondary text-lg">+91</span>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  className="h-14 text-lg flex-grow"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                  required
                />
              </div>
            </div>
            <Button size="xl" className="w-full font-bold" disabled={isLoading || phoneNumber.length !== 10}>
              {isLoading ? <Loader2 className="animate-spin" /> : 'Send OTP'}
            </Button>
          </form>
        );
      case 'otp':
        return (
          <form onSubmit={handleVerifyOtp} className="space-y-6">
             <div className="space-y-2">
              <label htmlFor="otp" className="text-sm font-medium text-foreground/80">
                Enter OTP
              </label>
              <Input
                id="otp"
                type="text"
                inputMode="numeric"
                placeholder="4-digit OTP"
                className="h-14 text-center text-2xl tracking-[1em]"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))}
                required
              />
            </div>
            <Button size="xl" className="w-full font-bold" disabled={isLoading || otp.length !== 4}>
              {isLoading ? <Loader2 className="animate-spin" /> : 'Verify & Proceed'}
            </Button>
          </form>
        );
      case 'details':
        return (
           <form onSubmit={handleCreateAccount} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullname">Full Name</Label>
                <Input id="fullname" placeholder="Enter your full name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <Button size="xl" type="submit" className="w-full font-bold !mt-6" disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin" /> : 'Create Account'}
              </Button>
           </form>
        )
    }
  }

  return (
    <div className={cn("flex min-h-screen flex-col items-center justify-center p-4 transition-colors duration-500",
      view === 'splash' ? 'bg-primary' : 'bg-secondary'
    )}>
      {view === 'splash' ? (
         <div className="flex flex-col items-center justify-center text-center animate-in fade-in-0 duration-1000">
            <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-foreground shadow-2xl">
                <Bike className="h-16 w-16 text-primary" />
            </div>
            <h1 className="text-6xl font-bold text-foreground">Rapido</h1>
            <p className="mt-2 text-lg text-foreground/80">Fast. Affordable. Safe.</p>
        </div>
      ) : (
        <main className="w-full max-w-md animate-in fade-in-50 duration-500">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="text-4xl font-bold text-primary">RapidGo</CardTitle>
              <CardDescription>
                {step === 'details' ? 'Just one more step' : 'Your smart ride-hailing app'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {renderForm()}
            </CardContent>
            {step !== 'details' && (
              <CardFooter className="flex flex-col items-center justify-center text-xs text-muted-foreground text-center">
                 <p>By continuing, you agree to our</p>
                 <p><a href="#" className="underline">Terms of Service</a> & <a href="#" className="underline">Privacy Policy</a></p>
              </CardFooter>
            )}
          </Card>
        </main>
      )}
    </div>
  );
}
