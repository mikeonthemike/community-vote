import React, { useState, useEffect } from 'react';
import { Lightbulb, Users, Award, Wifi, WifiOff } from 'lucide-react';
import PitchForm from './components/PitchForm';
import PitchGallery from './components/PitchGallery';
import Leaderboard from './components/Leaderboard';
import AdminPanel from './components/AdminPanel';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { Pitch, PitchFormData } from './types/pitch';
import { generateSessionId } from './utils/storage';
import { usePitches } from './hooks/usePitches';
import { useTabVisibility } from './hooks/useSettings';

function App() {
  const [activeTab, setActiveTab] = useState<'submit' | 'browse' | 'leaderboard'>('browse');
  const [userSessionId] = useState(() => generateSessionId());
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { pitches, loading, error, createPitch, votePitch, refetch } = usePitches(userSessionId);
  const { tabVisibility, loading: settingsLoading } = useTabVisibility();

  const handleSubmitPitch = async (pitchData: PitchFormData) => {
    try {
      setIsSubmitting(true);
      await createPitch(pitchData);
      setActiveTab('browse');
    } catch (error) {
      console.error('Failed to submit pitch:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVote = async (pitchId: string) => {
    try {
      await votePitch(pitchId);
    } catch (error) {
      console.error('Failed to vote:', error);
    }
  };

  // Update active tab if current tab becomes hidden
  useEffect(() => {
    if (!settingsLoading) {
      if (activeTab === 'browse' && !tabVisibility.browse_pitches) {
        if (tabVisibility.leaderboard) {
          setActiveTab('leaderboard');
        } else {
          setActiveTab('submit');
        }
      } else if (activeTab === 'leaderboard' && !tabVisibility.leaderboard) {
        if (tabVisibility.browse_pitches) {
          setActiveTab('browse');
        } else {
          setActiveTab('submit');
        }
      }
    }
  }, [tabVisibility, activeTab, settingsLoading]);

  const tabs = [
    { id: 'submit' as const, label: 'Submit Pitch', icon: Lightbulb },
    ...(tabVisibility.browse_pitches ? [{ id: 'browse' as const, label: 'Browse Pitches', icon: Users, count: pitches.length }] : []),
    ...(tabVisibility.leaderboard ? [{ id: 'leaderboard' as const, label: 'Leaderboard', icon: Award }] : []),
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">PitchBoard</h1>
                <p className="text-xs text-gray-500">Community Pitch Competition</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full ${error ? 'bg-red-500' : 'bg-green-500'}`}></div>
                <span>{pitches.length} pitches</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>{pitches.reduce((sum, p) => sum + p.votes, 0)} votes</span>
              </div>
              {error ? (
                <WifiOff className="w-4 h-4 text-red-500" />
              ) : (
                <Wifi className="w-4 h-4 text-green-500" />
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      activeTab === tab.id
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6">
            <ErrorMessage message={error} onRetry={refetch} />
          </div>
        )}

        {activeTab === 'submit' && (
          <div className="max-w-2xl mx-auto">
            <PitchForm onSubmit={handleSubmitPitch} isSubmitting={isSubmitting} />
          </div>
        )}

        {activeTab === 'browse' && (
          <>
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <LoadingSpinner size="lg" />
                <span className="ml-3 text-gray-600">Loading pitches...</span>
              </div>
            ) : (
              <PitchGallery
                pitches={pitches}
                onVote={handleVote}
                userSessionId={userSessionId}
              />
            )}
          </>
        )}

        {activeTab === 'leaderboard' && (
          <div className="max-w-2xl mx-auto">
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <LoadingSpinner size="lg" />
                <span className="ml-3 text-gray-600">Loading leaderboard...</span>
              </div>
            ) : (
              <Leaderboard pitches={pitches} />
            )}
          </div>
        )}
      </main>
      
    </div>
  );
}

export default App;