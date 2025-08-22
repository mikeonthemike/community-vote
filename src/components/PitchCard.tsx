import React from 'react';
import { ThumbsUp, User, Calendar, ExternalLink } from 'lucide-react';
import { Pitch } from '../types/pitch';

interface PitchCardProps {
  pitch: Pitch;
  onVote: (pitchId: string) => void;
  userSessionId: string;
}

const PitchCard: React.FC<PitchCardProps> = ({ pitch, onVote, userSessionId }) => {
  const hasVoted = pitch.voters.has(userSessionId);
  const [videoError, setVideoError] = React.useState(false);
  const [imageError, setImageError] = React.useState(false);

  const getVideoEmbedUrl = (url: string): string => {
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes('vimeo.com/')) {
      const videoId = url.split('vimeo.com/')[1]?.split('?')[0];
      return `https://player.vimeo.com/video/${videoId}`;
    }
    return url;
  };

  const getVideoThumbnail = (url: string): string => {
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    }
    // For other video sources, we'll use the default image
    return '';
  };

  const isVideoSupported = (url: string): boolean => {
    return url.includes('youtube.com/watch?v=') || 
           url.includes('youtu.be/') || 
           url.includes('vimeo.com/');
  };

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  const DefaultVideoPlaceholder = () => (
    <a
      href={pitch.videoLink}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center hover:from-blue-200 hover:to-purple-200 transition-all duration-200 cursor-pointer group"
    >
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-3 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-200">
          <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8 5v10l7-5-7-5z"/>
          </svg>
        </div>
        <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">View Pitch</p>
        <p className="text-xs text-gray-500 mt-1 group-hover:text-gray-600">Click to view</p>
      </div>
    </a>
  );

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group">
      <div className="aspect-video bg-gray-100 overflow-hidden">
        {pitch.videoLink && !videoError && isVideoSupported(pitch.videoLink) ? (
          <iframe
            src={getVideoEmbedUrl(pitch.videoLink)}
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onError={() => setVideoError(true)}
          />
        ) : pitch.videoLink && !imageError && getVideoThumbnail(pitch.videoLink) ? (
          <div className="relative w-full h-full">
            <img
              src={getVideoThumbnail(pitch.videoLink)}
              alt={pitch.title}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-8 h-8 text-blue-600 ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8 5v10l7-5-7-5z"/>
                </svg>
              </div>
            </div>
          </div>
        ) : (
          <DefaultVideoPlaceholder />
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
            {pitch.title}
          </h3>
          <a
            href={pitch.videoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
            title="Open pitch in new tab"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="mb-6">
          <p className="text-gray-700 text-base leading-relaxed">{pitch.description}</p>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <User className="w-4 h-4" />
            <span>{pitch.name}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(pitch.createdAt)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={() => onVote(pitch.id)}
            disabled={hasVoted}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              hasVoted
                ? 'bg-green-100 text-green-700 cursor-not-allowed'
                : 'bg-blue-50 text-blue-700 hover:bg-blue-100 active:scale-95'
            }`}
          >
            <ThumbsUp className={`w-4 h-4 ${hasVoted ? 'fill-current' : ''}`} />
            <span>{hasVoted ? 'Voted' : 'Vote'}</span>
          </button>
          
          <div className="flex items-center gap-1 text-lg font-semibold text-gray-700">
            <span>{pitch.votes}</span>
            <span className="text-sm text-gray-500">votes</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PitchCard;