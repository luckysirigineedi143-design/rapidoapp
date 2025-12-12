"use client";

import { useState } from 'react';
import LoginPage from '@/components/app/LoginPage';
import HomePage from '@/components/app/HomePage';
import RideHistoryPage from '@/app/ride-history/page';
import ProfilePage from '@/components/app/ProfilePage';
import WalletPage from './wallet/page';
import PermissionsPage from '@/components/app/PermissionsPage';

export type AppScreen = 'login' | 'home' | 'history' | 'profile' | 'wallet' | 'permissions';

export interface User {
  name: string;
  email: string;
  phone: string;
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const handleLoginSuccess = (loggedInUser: User) => {
    setIsLoggedIn(true);
    setUser(loggedInUser);
    setScreen('permissions');
  };
  
  const handlePermissionsGranted = () => {
    setScreen('home');
  }
  
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setScreen('login');
  }

  const navigateTo = (targetScreen: AppScreen) => {
    if (isLoggedIn) {
      setScreen(targetScreen);
    } else {
      handleLogout();
    }
  }

  const renderScreen = () => {
    switch(screen) {
      case 'login':
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
      case 'permissions':
        return <PermissionsPage onPermissionsGranted={handlePermissionsGranted} />;
      case 'home':
        return <HomePage navigateTo={navigateTo} onLogout={handleLogout} />;
      case 'history':
        return <RideHistoryPage navigateTo={navigateTo} />;
      case 'profile':
        return <ProfilePage navigateTo={navigateTo} user={user} onLogout={handleLogout} />;
      case 'wallet':
        return <WalletPage navigateTo={navigateTo} />;
      default:
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
    }
  }

  return <>{renderScreen()}</>;
}
