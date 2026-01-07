import { useEffect, useState } from 'react';
import { hasOnboarded } from '@/lib/storage';
import Onboarding from './Onboarding';
import Home from './Home';

const Index = () => {
  const [showOnboarding, setShowOnboarding] = useState(!hasOnboarded());

  useEffect(() => {
    const checkOnboarding = () => {
      setShowOnboarding(!hasOnboarded());
    };
    
    // Check on mount and on storage changes
    checkOnboarding();
    window.addEventListener('storage', checkOnboarding);
    
    return () => window.removeEventListener('storage', checkOnboarding);
  }, []);

  // Also check after navigation
  useEffect(() => {
    const interval = setInterval(() => {
      if (hasOnboarded() && showOnboarding) {
        setShowOnboarding(false);
      }
    }, 100);
    
    return () => clearInterval(interval);
  }, [showOnboarding]);

  if (showOnboarding) {
    return <Onboarding />;
  }

  return <Home />;
};

export default Index;
