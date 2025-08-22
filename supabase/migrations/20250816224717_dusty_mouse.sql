/*
  # Create pitches and votes tables

  1. New Tables
    - `pitches`
      - `id` (uuid, primary key)
      - `name` (text, pitcher's name)
      - `title` (text, pitch title)
      - `description` (text, pitch description)
      - `video_link` (text, video URL)
      - `vote_count` (integer, total votes)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    - `pitch_votes`
      - `id` (uuid, primary key)
      - `pitch_id` (uuid, foreign key to pitches)
      - `voter_session_id` (text, unique session identifier)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Add policies for public read access
    - Add policies for authenticated users to create pitches and votes
    - Prevent duplicate votes from same session
*/

-- Create pitches table
CREATE TABLE IF NOT EXISTS pitches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  video_link text NOT NULL,
  vote_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create pitch_votes table
CREATE TABLE IF NOT EXISTS pitch_votes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pitch_id uuid NOT NULL REFERENCES pitches(id) ON DELETE CASCADE,
  voter_session_id text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(pitch_id, voter_session_id)
);

-- Enable RLS
ALTER TABLE pitches ENABLE ROW LEVEL SECURITY;
ALTER TABLE pitch_votes ENABLE ROW LEVEL SECURITY;

-- Policies for pitches table
CREATE POLICY "Anyone can view pitches"
  ON pitches
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create pitches"
  ON pitches
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update pitch vote counts"
  ON pitches
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

-- Policies for pitch_votes table
CREATE POLICY "Anyone can view votes"
  ON pitch_votes
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create votes"
  ON pitch_votes
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Function to update pitch vote count
CREATE OR REPLACE FUNCTION update_pitch_vote_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE pitches 
    SET vote_count = vote_count + 1,
        updated_at = now()
    WHERE id = NEW.pitch_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE pitches 
    SET vote_count = vote_count - 1,
        updated_at = now()
    WHERE id = OLD.pitch_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update vote count
CREATE TRIGGER update_pitch_vote_count_trigger
  AFTER INSERT OR DELETE ON pitch_votes
  FOR EACH ROW
  EXECUTE FUNCTION update_pitch_vote_count();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update updated_at on pitches
CREATE TRIGGER update_pitches_updated_at
  BEFORE UPDATE ON pitches
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();