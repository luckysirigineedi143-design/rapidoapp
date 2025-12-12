
"use client";

import { ArrowLeft, ArrowRight, Banknote, CreditCard, Receipt, Wallet as WalletIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { AppScreen } from "../page";

const transactions = [
    { type: "Ride Fare", date: "June 12, 2024", amount: -120, icon: "ride" },
    { type: "Added to Wallet", date: "June 10, 2024", amount: 500, icon: "add" },
    { type: "Ride Fare", date: "June 9, 2024", amount: -85, icon: "ride" },
];

export default function WalletPage({ navigateTo }: { navigateTo: (screen: AppScreen) => void }) {
    
    const getTransactionIcon = (type: string) => {
        if (type === 'ride') {
            return <div className="p-2 bg-muted rounded-full"><Receipt className="w-5 h-5 text-muted-foreground"/></div>;
        }
        return <div className="p-2 bg-green-100 dark:bg-green-900/50 rounded-full"><Banknote className="w-5 h-5 text-green-600 dark:text-green-400"/></div>;
    }

  return (
    <div className="min-h-screen bg-secondary">
      <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-30 border-b">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={() => navigateTo('home')}>
                <ArrowLeft />
              </Button>
              <h1 className="text-xl font-bold">Wallet</h1>
            </div>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-8 space-y-6">
        <Card>
            <CardContent className="p-6 flex items-center justify-between">
                <div>
                    <p className="text-muted-foreground">Wallet Balance</p>
                    <p className="text-3xl font-bold">₹295.00</p>
                </div>
                <Button>
                    Add Money
                </Button>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
            </CardHeader>
             <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-secondary">
                    <div className="flex items-center gap-4">
                        <WalletIcon className="text-primary"/>
                        <span className="font-medium">Cash</span>
                    </div>
                     <ArrowRight className="text-muted-foreground"/>
                </div>
                 <div className="flex items-center justify-between p-4 rounded-lg bg-secondary">
                    <div className="flex items-center gap-4">
                        <CreditCard className="text-primary"/>
                        <span className="font-medium">UPI & Cards</span>
                    </div>
                     <ArrowRight className="text-muted-foreground"/>
                </div>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {transactions.map((tx, index) => (
                        <div key={index}>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    {getTransactionIcon(tx.icon)}
                                    <div>
                                        <p className="font-semibold">{tx.type}</p>
                                        <p className="text-sm text-muted-foreground">{tx.date}</p>
                                    </div>
                                </div>
                                <p className={`font-bold ${tx.amount > 0 ? 'text-green-600 dark:text-green-400' : ''}`}>
                                    {tx.amount > 0 ? `+₹${tx.amount.toFixed(2)}` : `-₹${Math.abs(tx.amount).toFixed(2)}`}
                                </p>
                            </div>
                            {index < transactions.length - 1 && <Separator className="my-4"/>}
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
