import React from 'react';
import { Grid3X3, List } from 'lucide-react';
import { Pitch } from '../types/pitch';
import PitchCard from './PitchCard';

interface PitchGalleryProps {
  pitches: Pitch[];
  onVote: (pitchId: string) => void;
  userSessionId: string;
}

const PitchGallery: React.FC<PitchGalleryProps> = ({ pitches, onVote, userSessionId }) => {
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');

  if (pitches.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-12 border border-gray-100 text-center">
        <Grid3X3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No Pitches Yet</h3>
        <p className="text-gray-500">Be the first to share your amazing idea!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Community Pitches</h2>
          <p className="text-gray-600">{pitches.length} pitch{pitches.length !== 1 ? 'es' : ''} submitted</p>
        </div>
        
        <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'grid' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-colors ${
              viewMode === 'list' 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className={
        viewMode === 'grid' 
          ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
          : 'space-y-6'
      }>
        {pitches.map(pitch => (
          <PitchCard
            key={pitch.id}
            pitch={pitch}
            onVote={onVote}
            userSessionId={userSessionId}
          />
        ))}
      </div>
    </div>
  );
};

export default PitchGallery;