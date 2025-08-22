import { useState, useEffect } from 'react';
import { Pitch, PitchFormData } from '../types/pitch';
import { PitchService } from '../services/pitchService';

export const usePitches = (userSessionId: string) => {
  const [pitches, setPitches] = useState<Pitch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userVotes, setUserVotes] = useState<Set<string>>(new Set());

  const loadPitches = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [pitchesData, votesData] = await Promise.all([
        PitchService.getAllPitches(),
        PitchService.getUserVotes(userSessionId)
      ]);

      // Update pitches with voter information
      const pitchesWithVoters = await Promise.all(
        pitchesData.map(async (pitch) => {
          const voters = await PitchService.getPitchVoters(pitch.id);
          return { ...pitch, voters };
        })
      );

      setPitches(pitchesWithVoters);
      setUserVotes(votesData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load pitches');
      console.error('Error loading pitches:', err);
    } finally {
      setLoading(false);
    }
  };

  const createPitch = async (pitchData: PitchFormData) => {
    try {
      setError(null);
      const newPitch = await PitchService.createPitch(pitchData);
      setPitches(prev => [newPitch, ...prev]);
      return newPitch;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create pitch');
      throw err;
    }
  };

  const votePitch = async (pitchId: string) => {
    try {
      setError(null);
      const success = await PitchService.votePitch(pitchId, userSessionId);
      
      if (success) {
        // Update local state optimistically
        setPitches(prev =>
          prev.map(pitch => {
            if (pitch.id === pitchId) {
              const newVoters = new Set(pitch.voters);
              newVoters.add(userSessionId);
              return {
                ...pitch,
                votes: pitch.votes + 1,
                voters: newVoters
              };
            }
            return pitch;
          })
        );
        
        setUserVotes(prev => new Set([...prev, pitchId]));
        return true;
      }
      return false;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to vote');
      throw err;
    }
  };

  useEffect(() => {
    loadPitches();
  }, [userSessionId]);

  return {
    pitches,
    loading,
    error,
    userVotes,
    createPitch,
    votePitch,
    refetch: loadPitches
  };
};