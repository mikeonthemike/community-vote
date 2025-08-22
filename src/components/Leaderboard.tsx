import React from 'react';
import { Trophy, Medal, Award, TrendingUp } from 'lucide-react';
import { Pitch } from '../types/pitch';

interface LeaderboardProps {
  pitches: Pitch[];
}

const Leaderboard: React.FC<LeaderboardProps> = ({ pitches }) => {
  const sortedPitches = [...pitches].sort((a, b) => b.votes - a.votes);
  const topPitches = sortedPitches.slice(0, 10);

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 1:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 2:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-sm font-bold text-gray-500">#{index + 1}</span>;
    }
  };

  const getRankStyle = (index: number) => {
    switch (index) {
      case 0:
        return 'bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200';
      case 1:
        return 'bg-gradient-to-r from-gray-50 to-slate-50 border-gray-200';
      case 2:
        return 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200';
      default:
        return 'bg-white border-gray-100';
    }
  };

  if (topPitches.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-100 rounded-lg">
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Leaderboard</h2>
        </div>
        <div className="text-center py-8">
          <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No pitches yet. Be the first to submit!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-purple-100 rounded-lg">
          <TrendingUp className="w-6 h-6 text-purple-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Leaderboard</h2>
      </div>

      <div className="space-y-3">
        {topPitches.map((pitch, index) => (
          <div
            key={pitch.id}
            className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${getRankStyle(index)}`}
          >
            <div className="flex-shrink-0">
              {getRankIcon(index)}
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 truncate">{pitch.title}</h3>
              <p className="text-sm text-gray-600 truncate">by {pitch.name}</p>
            </div>
            
            <div className="flex-shrink-0 text-right">
              <div className="text-lg font-bold text-gray-900">{pitch.votes}</div>
              <div className="text-xs text-gray-500">votes</div>
            </div>
          </div>
        ))}
      </div>

      {sortedPitches.length > 10 && (
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-500">
            Showing top 10 of {sortedPitches.length} pitches
          </p>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;