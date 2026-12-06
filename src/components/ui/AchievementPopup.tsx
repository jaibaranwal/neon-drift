import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Trophy, X } from 'lucide-react';

export const AchievementPopup: React.FC = () => {
  const { recentAchievement, dismissAchievementPopup } = useGameStore();

  React.useEffect(() => {
    if (recentAchievement) {
      const timer = setTimeout(() => {
        dismissAchievementPopup();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [recentAchievement, dismissAchievementPopup]);

  if (!recentAchievement) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
      <div className="flex items-center gap-3 px-4 py-2.5 glass-panel rounded-xl neon-border-cyan bg-cyan-950/90 text-white shadow-2xl">
        <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/40">
          <Trophy className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-widest text-cyan-400 font-mono">Achievement Unlocked!</p>
          <h4 className="text-xs sm:text-sm font-bold font-orbitron text-white">{recentAchievement}</h4>
        </div>
        <button
          onClick={dismissAchievementPopup}
          aria-label="Dismiss achievement notification"
          className="ml-2 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
