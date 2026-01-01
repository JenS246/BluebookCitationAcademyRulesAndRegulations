import React from 'react';
import { UserProgress, RANKS, Level } from '../types';
import { CURRICULUM } from '../constants';
import { Lock, CheckCircle, Play, Award, Star } from 'lucide-react';

interface DashboardProps {
  progress: UserProgress;
  onSelectLevel: (levelId: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ progress, onSelectLevel }) => {
  const currentRankIndex = RANKS.findIndex(r => r.name === progress.currentRank);
  const nextRank = RANKS[currentRankIndex + 1];
  
  // Calculate Progress to next rank
  const currentLevelMin = RANKS[currentRankIndex].minXp;
  const nextLevelMin = nextRank ? nextRank.minXp : currentLevelMin; // Cap at max
  const range = nextLevelMin - currentLevelMin;
  const currentInRank = progress.xp - currentLevelMin;
  const percentage = nextRank ? Math.min(100, Math.max(0, (currentInRank / range) * 100)) : 100;

  return (
    <div className="min-h-screen bg-academy-navy p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header / Stats */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-700 pb-8">
          <div>
            <h2 className="text-3xl font-serif text-white mb-2">Associate Dashboard</h2>
            <p className="text-slate-400">Welcome back. Your training continues.</p>
          </div>
          
          <div className="flex items-center gap-6 bg-slate-800/50 p-4 rounded-lg border border-slate-700">
            <div className="text-right">
              <div className="text-xs text-academy-gold uppercase tracking-wider font-bold mb-1">Current Rank</div>
              <div className="text-xl text-white font-serif">{progress.currentRank}</div>
            </div>
            <Award className="w-10 h-10 text-academy-gold" />
            <div className="text-right border-l border-slate-600 pl-6">
              <div className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Total XP</div>
              <div className="text-xl text-white font-mono">{progress.xp}</div>
            </div>
          </div>
        </header>

        {/* Rank Progress Bar */}
        <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-800">
           <div className="flex justify-between text-sm mb-2">
             <span className="text-slate-300">Progress to {nextRank ? nextRank.name : 'Max Rank'}</span>
             <span className="text-academy-gold font-mono">{progress.xp} / {nextRank ? nextRank.minXp : 'MAX'} XP</span>
           </div>
           <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
             <div 
                className="h-full bg-academy-gold transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                style={{ width: `${percentage}%` }}
             ></div>
           </div>
        </div>

        {/* Level Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CURRICULUM.map((level, index) => {
            const isCompleted = progress.completedLevels.includes(level.id);
            const isLocked = index > 0 && !progress.completedLevels.includes(CURRICULUM[index - 1].id);
            
            return (
              <button
                key={level.id}
                disabled={isLocked}
                onClick={() => onSelectLevel(level.id)}
                className={`group relative text-left p-6 rounded-xl border transition-all duration-300 
                  ${isLocked 
                    ? 'bg-slate-900/50 border-slate-800 opacity-75 cursor-not-allowed' 
                    : 'bg-gradient-to-br from-slate-800 to-slate-900 border-slate-600 hover:border-academy-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.1)]'
                  }
                `}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Module 0{level.id}
                  </span>
                  {isCompleted ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : isLocked ? (
                    <Lock className="w-5 h-5 text-slate-600" />
                  ) : (
                    <Play className="w-5 h-5 text-academy-gold group-hover:scale-110 transition-transform" />
                  )}
                </div>
                
                <h3 className={`text-xl font-serif mb-2 ${isLocked ? 'text-slate-500' : 'text-white'}`}>
                  {level.title.replace(/Level \d+: /, '')}
                </h3>
                
                <p className="text-sm text-slate-400 line-clamp-2 mb-6 h-10">
                  {level.description}
                </p>

                <div className="flex items-center gap-2 text-xs font-medium text-academy-gold bg-academy-gold/10 inline-flex px-3 py-1 rounded-full">
                  <Star className="w-3 h-3" />
                  <span>{level.xpReward} XP</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;