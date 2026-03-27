'use client';

import { useEffect } from 'react';

export function useNavbarRefresh() {
  useEffect(() => {
    // Listen for storage changes from other tabs
    const handleStorageChange = () => {
      window.dispatchEvent(new CustomEvent('navbarRefresh'));
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);
}