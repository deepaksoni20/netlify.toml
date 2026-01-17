
import React, { useState, useEffect } from 'react';
import Splash from './components/Splash';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import { UserProfile, FitnessGoal, BodyType } from './types';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    // Splash screen duration 4 seconds
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 4000);
    
    // Load profile from local storage if exists
    const savedProfile = localStorage.getItem('fitai_profile');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }

    return () => clearTimeout(timer);
  }, []);

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('fitai_profile', JSON.stringify(profile));
  };

  if (showSplash) {
    return <Splash />;
  }

  if (!userProfile) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return <Dashboard profile={userProfile} onUpdateProfile={handleOnboardingComplete} />;
};

export default App;
