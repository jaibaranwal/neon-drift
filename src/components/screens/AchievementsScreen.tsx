import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { ACHIEVEMENTS } from '../../data/gameData';
import { Award, CheckCircle2, Lock, Coins } from 'lucide-react';

export const AchievementsScreen: React.FC = () => {
  const { progress } = useGameStore();

  return (
    <div className="w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-start md:justify-center relative overflow-y-auto pt-20 pb-8 px-4 md:px-6">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-950/20 via-black to-black pointer-events-none" />

      <div className="z-10 w-full max-w-3xl glass-panel p-6 rounded-2xl neon-border-pink bg-pink-950/20">
        <div className="mb-6">
          <h2 className="text-3xl font-extrabold font-orbitron neon-text-pink tracking-wider flex items-center gap-2">
            <Award className="w-7 h-7 text-amber-400" /> ACHIEVEMENTS &amp; BADGES
          </h2>
          <p className="text-xs font-mono text-pink-300/70 uppercase mt-1">
            UNLOCKED {Object.keys(progress.achievements).length} OF {ACHIEVEMENTS.length} BADGES
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono">
          {ACHIEVEMENTS.map((ach) => {
            const isUnlocked = !!progress.achievements[ach.id]?.unlocked;

            return (
              <div
                key={ach.id}
                className={`p-4 rounded-xl border flex items-start gap-3 transition-all ${
                  isUnlocked
                    ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                    : 'border-gray-800 bg-gray-900/40 text-gray-500 opacity-70'
                }`}
              >
                <div className={`p-2.5 rounded-lg ${isUnlocked ? 'bg-amber-500/20 text-amber-400' : 'bg-gray-800 text-gray-600'}`}>
                  {isUnlocked ? <CheckCircle2 className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-bold font-orbitron text-sm text-white">{ach.title}</h4>
                    <span className="text-xs font-mono text-amber-400 flex items-center gap-1">
                      <Coins className="w-3 h-3" /> +{ach.rewardCoins}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{ach.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
