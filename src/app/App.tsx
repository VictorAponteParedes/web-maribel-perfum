import React, { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from '../navigation/AppRoutes';
import { useWebSettingsStore } from '@/features/web-settings';

export const App: React.FC = () => {
  const fetchWebSettings = useWebSettingsStore((state) => state.fetchWebSettings);

  useEffect(() => {
    fetchWebSettings();

    const handleRefreshSettings = () => {
      if (document.visibilityState === 'visible') {
        fetchWebSettings(true);
      }
    };

    const handleWindowFocus = () => {
      fetchWebSettings(true);
    };

    document.addEventListener('visibilitychange', handleRefreshSettings);
    window.addEventListener('focus', handleWindowFocus);

    return () => {
      document.removeEventListener('visibilitychange', handleRefreshSettings);
      window.removeEventListener('focus', handleWindowFocus);
    };
  }, [fetchWebSettings]);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
