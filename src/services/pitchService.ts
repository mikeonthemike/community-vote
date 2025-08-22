import { supabase } from '../lib/supabase';
import { Pitch, PitchFormData } from '../types/pitch';

export class PitchService {
  static async getAllPitches(): Promise<Pitch[]> {
    try {
      const { data, error } = await supabase
        .from('pitches')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      return data.map(pitch => ({
        id: pitch.id,
        name: pitch.name,
        title: pitch.title,
        description: pitch.description,
        videoLink: pitch.video_link,
        votes: pitch.vote_count,
        createdAt: new Date(pitch.created_at),
        voters: new Set<string>() // We'll populate this separately
      }));
    } catch (error) {
      console.error('Error fetching pitches:', error);
      throw error;
    }
  }

  static async createPitch(pitchData: PitchFormData): Promise<Pitch> {
    try {
      const { data, error } = await supabase
        .from('pitches')
        .insert({
          name: pitchData.name,
          title: pitchData.title,
          description: pitchData.description,
          video_link: pitchData.videoLink,
        })
        .select()
        .single();

      if (error) throw error;

      return {
        id: data.id,
        name: data.name,
        title: data.title,
        description: data.description,
        videoLink: data.video_link,
        votes: data.vote_count,
        createdAt: new Date(data.created_at),
        voters: new Set<string>()
      };
    } catch (error) {
      console.error('Error creating pitch:', error);
      throw error;
    }
  }

  static async votePitch(pitchId: string, voterSessionId: string): Promise<boolean> {
    try {
      // Check if user has already voted
      const { data: existingVote } = await supabase
        .from('pitch_votes')
        .select('id')
        .eq('pitch_id', pitchId)
        .eq('voter_session_id', voterSessionId)
        .single();

      if (existingVote) {
        return false; // Already voted
      }

      // Insert vote
      const { error } = await supabase
        .from('pitch_votes')
        .insert({
          pitch_id: pitchId,
          voter_session_id: voterSessionId,
        });

      if (error) throw error;

      return true; // Vote successful
    } catch (error) {
      console.error('Error voting for pitch:', error);
      throw error;
    }
  }

  static async getUserVotes(voterSessionId: string): Promise<Set<string>> {
    try {
      const { data, error } = await supabase
        .from('pitch_votes')
        .select('pitch_id')
        .eq('voter_session_id', voterSessionId);

      if (error) throw error;

      return new Set(data.map(vote => vote.pitch_id));
    } catch (error) {
      console.error('Error fetching user votes:', error);
      return new Set();
    }
  }

  static async getPitchVoters(pitchId: string): Promise<Set<string>> {
    try {
      const { data, error } = await supabase
        .from('pitch_votes')
        .select('voter_session_id')
        .eq('pitch_id', pitchId);

      if (error) throw error;

      return new Set(data.map(vote => vote.voter_session_id));
    } catch (error) {
      console.error('Error fetching pitch voters:', error);
      return new Set();
    }
  }
}