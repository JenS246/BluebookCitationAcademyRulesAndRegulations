import React, { useState, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import Dashboard from './components/Dashboard';
import GameEngine from './components/GameEngine';
import { UserProgress, RANKS, Level } from './types';
import { CURRICULUM } from './constants';

type View = 'WELCOME' | 'DASHBOARD' | 'GAME';

const STORAGE_KEY = 'citation-academy-progress';

const App: React.FC = () => {
  const [view, setView] = useState<View>('WELCOME');
  const [activeLevelId, setActiveLevelId] = useState<number | null>(null);
  
  // Initialize Progress
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      xp: 0,
      completedLevels: [],
      currentRank: RANKS[0].name
    };
  });

  // Save progress on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const updateRank = (currentXp: number) => {
    // Find highest rank eligible
    let newRank = RANKS[0].name;
    for (const rank of RANKS) {
      if (currentXp >= rank.minXp) {
        newRank = rank.name;
      }
    }
    return newRank;
  };

  const handleStart = () => {
    setView('DASHBOARD');
  };

  const handleLevelSelect = (levelId: number) => {
    setActiveLevelId(levelId);
    setView('GAME');
  };

  const handleLevelComplete = (xpEarned: number) => {
    if (!activeLevelId) return;

    setProgress(prev => {
      // Only award XP if level wasn't previously completed (or maybe generic small amount for replay? Let's strictly award once for now)
      const isReplay = prev.completedLevels.includes(activeLevelId);
      const newXp = isReplay ? prev.xp : prev.xp + xpEarned;
      
      const newCompleted = isReplay ? prev.completedLevels : [...prev.completedLevels, activeLevelId];
      
      return {
        xp: newXp,
        completedLevels: newCompleted,
        currentRank: updateRank(newXp)
      };
    });

    setView('DASHBOARD');
    setActiveLevelId(null);
  };

  const handleExitGame = () => {
    setView('DASHBOARD');
    setActiveLevelId(null);
  };

  return (
    <div className="antialiased text-slate-200">
      {view === 'WELCOME' && <WelcomeScreen onStart={handleStart} />}
      
      {view === 'DASHBOARD' && (
        <Dashboard 
          progress={progress} 
          onSelectLevel={handleLevelSelect} 
        />
      )}

      {view === 'GAME' && activeLevelId && (
        <GameEngine 
          level={CURRICULUM.find(l => l.id === activeLevelId)!}
          onComplete={handleLevelComplete}
          onExit={handleExitGame}
        />
      )}
    </div>
  );
};

export default App;