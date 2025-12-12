"use client";

import { useState } from 'react';
import LoginPage from '@/components/app/LoginPage';
import HomePage from '@/components/app/HomePage';
import RideHistoryPage from '@/app/ride-history/page';
import ProfilePage from '@/components/app/ProfilePage';
import WalletPage from './wallet/page';
import PermissionsPage from '@/components/app/PermissionsPage';

export type AppScreen = 'login' | 'home' | 'history' | 'profile' | 'wallet' | 'permissions';

export default function Home() {
  const [screen, setScreen] = useState<AppScreen>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setScreen('permissions');
  };
  
  const handlePermissionsGranted = () => {
    setScreen('home');
  }

  const navigateTo = (targetScreen: AppScreen) => {
    if (isLoggedIn) {
      setScreen(targetScreen);
    } else if (targetScreen === 'login') {
      setIsLoggedIn(false);
      setScreen('login');
    }
  }

  const renderScreen = () => {
    switch(screen) {
      case 'login':
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
      case 'permissions':
        return <PermissionsPage onPermissionsGranted={handlePermissionsGranted} />;
      case 'home':
        return <HomePage navigateTo={navigateTo} />;
      case 'history':
        return <RideHistoryPage navigateTo={navigateTo} />;
      case 'profile':
        return <ProfilePage navigateTo={navigateTo} />;
      case 'wallet':
        return <WalletPage navigateTo={navigateTo} />;
      default:
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
    }
  }

  return <>{renderScreen()}</>;
}
