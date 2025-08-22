/*
  # Add application settings table

  1. New Tables
    - `app_settings`
      - `id` (uuid, primary key)
      - `key` (text, unique) - setting identifier
      - `value` (jsonb) - setting value
      - `description` (text) - human readable description
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `app_settings` table
    - Add policy for public read access
    - Add policy for authenticated users to manage settings

  3. Initial Data
    - Insert default settings for tab visibility
*/

CREATE TABLE IF NOT EXISTS app_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value jsonb NOT NULL DEFAULT '{}',
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE app_settings ENABLE ROW LEVEL SECURITY;

-- Allow public read access to settings
CREATE POLICY "Settings are viewable by everyone"
  ON app_settings
  FOR SELECT
  TO public
  USING (true);

-- Allow authenticated users to manage settings (for admin purposes)
CREATE POLICY "Authenticated users can manage settings"
  ON app_settings
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Add trigger to update timestamp
CREATE TRIGGER update_app_settings_updated_at
  BEFORE UPDATE ON app_settings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert default settings
INSERT INTO app_settings (key, value, description) VALUES
  ('tab_visibility', '{"browse_pitches": true, "leaderboard": true}', 'Controls visibility of main navigation tabs'),
  ('app_config', '{"maintenance_mode": false, "max_pitches_per_user": null}', 'General application configuration')
ON CONFLICT (key) DO NOTHING;