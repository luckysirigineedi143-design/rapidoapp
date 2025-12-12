"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const [step, setStep] = useState<'number' | 'otp'>('number');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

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
    // Simulate API call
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
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    onLoginSuccess();
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <main className="w-full max-w-md">
        <Card className="shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-bold text-primary">RapidGo</CardTitle>
            <CardDescription>Your smart ride-hailing app</CardDescription>
          </CardHeader>
          <CardContent>
            {step === 'number' ? (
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
                <Button type="submit" style={{height: '56px'}} className="w-full font-bold" disabled={isLoading || phoneNumber.length !== 10}>
                  {isLoading ? <Loader2 className="animate-spin" /> : 'Send OTP'}
                </Button>
              </form>
            ) : (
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
                <Button type="submit" style={{height: '56px'}} className="w-full font-bold" disabled={isLoading}>
                  {isLoading ? <Loader2 className="animate-spin" /> : 'Verify & Proceed'}
                </Button>
              </form>
            )}
          </CardContent>
          <CardFooter className="flex flex-col items-center justify-center text-xs text-muted-foreground text-center">
             <p>By continuing, you agree to our</p>
             <p><a href="#" className="underline">Terms of Service</a> & <a href="#" className="underline">Privacy Policy</a></p>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
