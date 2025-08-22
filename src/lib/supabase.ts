import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      pitches: {
        Row: {
          id: string;
          name: string;
          title: string;
          description: string;
          video_link: string;
          vote_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          title: string;
          description: string;
          video_link: string;
          vote_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          title?: string;
          description?: string;
          video_link?: string;
          vote_count?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      pitch_votes: {
        Row: {
          id: string;
          pitch_id: string;
          voter_session_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          pitch_id: string;
          voter_session_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          pitch_id?: string;
          voter_session_id?: string;
          created_at?: string;
        };
      };
      app_settings: {
        Row: {
          id: string;
          key: string;
          value: any;
          description: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          value: any;
          description?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          key?: string;
          value?: any;
          description?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};