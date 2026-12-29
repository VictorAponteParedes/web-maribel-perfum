import React, { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from '../navigation/AppRoutes';
import { useWebSettingsStore } from '@/features/web-settings';
import { useSectionsStore } from '@/features/sections';

export const App: React.FC = () => {
  const fetchWebSettings = useWebSettingsStore((state) => state.fetchWebSettings);
  const fetchSections = useSectionsStore((state) => state.fetchSections);

  useEffect(() => {
    fetchWebSettings();
    fetchSections();

    const handleRefreshSettings = () => {
      if (document.visibilityState === 'visible') {
        fetchWebSettings(true);
        fetchSections(true);
      }
    };

    const handleWindowFocus = () => {
      fetchWebSettings(true);
      fetchSections(true);
    };

    document.addEventListener('visibilitychange', handleRefreshSettings);
    window.addEventListener('focus', handleWindowFocus);

    return () => {
      document.removeEventListener('visibilitychange', handleRefreshSettings);
      window.removeEventListener('focus', handleWindowFocus);
    };
  }, [fetchWebSettings, fetchSections]);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
