"use client";

import { useState } from 'react';
import LoginPage from '@/components/app/LoginPage';
import HomePage from '@/components/app/HomePage';
import RideHistoryPage from '@/app/ride-history/page';

type AppScreen = 'login' | 'home' | 'history';

export default function Home() {
  const [screen, setScreen] = useState<AppScreen>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setScreen('home');
  };
  
  const navigateTo = (targetScreen: AppScreen) => {
    if (isLoggedIn) {
      setScreen(targetScreen);
    }
  }

  const renderScreen = () => {
    switch(screen) {
      case 'login':
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
      case 'home':
        return <HomePage navigateTo={navigateTo} />;
      case 'history':
        return <RideHistoryPage navigateTo={navigateTo} />;
      default:
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
    }
  }

  return <>{renderScreen()}</>;
}
