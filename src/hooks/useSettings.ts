import { useState, useEffect } from 'react';
import { SettingsService, TabVisibilitySettings } from '../services/settingsService';

export const useTabVisibility = () => {
  const [tabVisibility, setTabVisibility] = useState<TabVisibilitySettings>({
    browse_pitches: true,
    leaderboard: true
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTabVisibility = async () => {
    try {
      setLoading(true);
      setError(null);
      const settings = await SettingsService.getTabVisibility();
      setTabVisibility(settings);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load settings');
      console.error('Error loading tab visibility:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateTabVisibility = async (newSettings: TabVisibilitySettings) => {
    try {
      setError(null);
      const success = await SettingsService.updateTabVisibility(newSettings);
      if (success) {
        setTabVisibility(newSettings);
        return true;
      }
      return false;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update settings');
      throw err;
    }
  };

  useEffect(() => {
    loadTabVisibility();
  }, []);

  return {
    tabVisibility,
    loading,
    error,
    updateTabVisibility,
    refetch: loadTabVisibility
  };
};