"use client";

import { useState } from 'react';
import LoginPage from '@/components/app/LoginPage';
import HomePage from '@/components/app/HomePage';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return <HomePage />;
}
