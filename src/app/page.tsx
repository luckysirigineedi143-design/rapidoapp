"use client";

import { useState } from 'react';
import LoginPage from '@/components/app/LoginPage';
import HomePage from '@/components/app/HomePage';
import RideHistoryPage from '@/app/ride-history/page';
import ProfilePage from '@/components/app/ProfilePage';
import WalletPage from './wallet/page';
import PermissionsPage from '@/components/app/PermissionsPage';
import { useUser } from '@/firebase';
import { Loader2 } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

export type AppScreen = 'login' | 'home' | 'history' | 'profile' | 'wallet' | 'permissions';

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'captain' | 'admin';
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  useState(() => {
    if (!isUserLoading && user && !userProfile) {
      const userDocRef = doc(firestore, "users", user.uid);
      getDoc(userDocRef).then(docSnap => {
        if (docSnap.exists()) {
          const profile = docSnap.data() as UserProfile;
          setUserProfile(profile);
          setScreen('permissions');
        } else {
          // New user, needs to fill details
          setScreen('login');
        }
      });
    }
  });

  const handleLoginSuccess = (profile: UserProfile) => {
    setUserProfile(profile);
    setScreen('permissions');
  };
  
  const handlePermissionsGranted = () => {
    setScreen('home');
  }
  
  const handleLogout = () => {
    // This will be handled by Firebase auth state change
  }

  const navigateTo = (targetScreen: AppScreen) => {
    setScreen(targetScreen);
  }

  if (isUserLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  if (!user || (user && !userProfile && screen === 'login')) {
     return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }
  
  const renderScreen = () => {
    switch(screen) {
      case 'permissions':
        return <PermissionsPage onPermissionsGranted={handlePermissionsGranted} />;
      case 'home':
        return <HomePage navigateTo={navigateTo} onLogout={handleLogout} />;
      case 'history':
        return <RideHistoryPage navigateTo={navigateTo} />;
      case 'profile':
        return <ProfilePage navigateTo={navigateTo} user={userProfile} onLogout={handleLogout} />;
      case 'wallet':
        return <WalletPage navigateTo={navigateTo} />;
      default:
        return <HomePage navigateTo={navigateTo} onLogout={handleLogout} />;
    }
  }

  return <>{renderScreen()}</>;
}
