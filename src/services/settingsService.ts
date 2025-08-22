import { supabase } from '../lib/supabase';

export interface TabVisibilitySettings {
  browse_pitches: boolean;
  leaderboard: boolean;
}

export interface AppSettings {
  tab_visibility: TabVisibilitySettings;
  app_config: {
    maintenance_mode: boolean;
    max_pitches_per_user: number | null;
  };
}

export class SettingsService {
  static async getTabVisibility(): Promise<TabVisibilitySettings> {
    try {
      const { data, error } = await supabase
        .from('app_settings')
        .select('value')
        .eq('key', 'tab_visibility')
        .single();

      if (error) {
        console.error('Error fetching tab visibility settings:', error);
        // Return default values if error
        return { browse_pitches: true, leaderboard: true };
      }

      return data.value as TabVisibilitySettings;
    } catch (error) {
      console.error('Error in getTabVisibility:', error);
      return { browse_pitches: true, leaderboard: true };
    }
  }

  static async updateTabVisibility(settings: TabVisibilitySettings): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('app_settings')
        .update({ 
          value: settings,
          updated_at: new Date().toISOString()
        })
        .eq('key', 'tab_visibility');

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error updating tab visibility:', error);
      return false;
    }
  }

  static async getAllSettings(): Promise<AppSettings | null> {
    try {
      const { data, error } = await supabase
        .from('app_settings')
        .select('key, value')
        .in('key', ['tab_visibility', 'app_config']);

      if (error) throw error;

      const settings: Partial<AppSettings> = {};
      data.forEach(setting => {
        settings[setting.key as keyof AppSettings] = setting.value;
      });

      return settings as AppSettings;
    } catch (error) {
      console.error('Error fetching all settings:', error);
      return null;
    }
  }
}