import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Calendar, Trophy, Play, CheckCircle } from 'lucide-react';

export const DailyChallengeScreen: React.FC = () => {
  const { setScreen, setGameMode, progress } = useGameStore();

  const todayStr = new Date().toISOString().split('T')[0];
  const isCompletedToday = progress.dailyChallenge.lastCompletedDate === todayStr;

  const handlePlayDaily = () => {
    setGameMode('DAILY_CHALLENGE');
    setScreen('PLAYING');
  };

  return (
    <div className="w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-950/30 via-black to-black pointer-events-none" />

      <div className="z-10 w-full max-w-lg glass-panel p-6 rounded-2xl neon-border-pink bg-pink-950/30 text-center space-y-4 font-mono">
        <div className="inline-block p-3 rounded-2xl bg-pink-500/20 text-pink-400 border border-pink-500/40 mx-auto">
          <Calendar className="w-8 h-8" />
        </div>

        <h2 className="text-3xl font-extrabold font-orbitron neon-text-pink tracking-wider">
          DAILY CHALLENGE
        </h2>
        <p className="text-xs text-pink-300/70 uppercase font-mono">
          DATE: {todayStr} // SEEDED PROCEDURAL RACEWAY
        </p>

        <div className="p-4 rounded-xl glass-panel border border-pink-500/30 text-left space-y-2 text-sm">
          <div className="flex justify-between items-center text-xs text-pink-400 font-orbitron font-bold">
            <span>TARGET GOAL</span>
            <span>20,000 PTS</span>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            Race on today&apos;s unique seed map without crashing. Clear the course to earn 200 Bonus Coins!
          </p>
        </div>

        {isCompletedToday ? (
          <div className="py-4 px-6 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-orbitron font-bold text-sm flex items-center justify-center gap-2">
            <CheckCircle className="w-5 h-5 text-amber-400" /> DAILY CHALLENGE COMPLETED TODAY!
          </div>
        ) : (
          <button
            onClick={handlePlayDaily}
            className="w-full py-4 rounded-xl bg-pink-500 text-white font-orbitron font-bold text-sm hover:bg-pink-400 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_#ff007f]"
          >
            <Play className="w-5 h-5 fill-current" /> START DAILY RACE
          </button>
        )}

        <div className="pt-2 text-xs text-gray-400 flex items-center justify-center gap-2">
          <Trophy className="w-4 h-4 text-amber-400" />
          <span>YOUR DAILY BEST: {progress.dailyChallenge.highScore.toLocaleString()} PTS</span>
        </div>
      </div>
    </div>
  );
};
