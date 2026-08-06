import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { RotateCcw, Home, Trophy, Coins, Flame } from 'lucide-react';

interface GameOverScreenProps {
  onPlayAgain: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ onPlayAgain }) => {
  const { lastRunSummary, setScreen, gameMode } = useGameStore();

  if (!lastRunSummary) return null;

  return (
    <div className="w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-950/30 via-black to-black pointer-events-none" />

      <div className="z-10 w-full max-w-md glass-panel p-6 rounded-2xl neon-border-pink bg-pink-950/40 text-center space-y-4">
        <h2 className="text-4xl font-black font-orbitron neon-text-pink tracking-widest">
          RACE OVER
        </h2>
        <p className="text-xs font-mono text-pink-300/70 uppercase tracking-widest">
          MODE: {gameMode} // TELEMETRY SUMMARY
        </p>

        {/* High Score Notification */}
        {lastRunSummary.isNewHighScore && (
          <div className="py-2 px-4 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-orbitron font-bold text-sm flex items-center justify-center gap-2 animate-bounce">
            <Trophy className="w-5 h-5 text-amber-400" /> NEW HIGH SCORE!
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="p-3 rounded-xl glass-panel border border-cyan-500/30 text-left">
            <span className="text-[10px] text-cyan-400 font-mono block">FINAL SCORE</span>
            <span className="text-xl font-bold font-orbitron text-white">
              {lastRunSummary.score.toLocaleString()}
            </span>
          </div>

          <div className="p-3 rounded-xl glass-panel border border-pink-500/30 text-left">
            <span className="text-[10px] text-pink-400 font-mono flex items-center gap-1">
              <Flame className="w-3 h-3" /> MAX COMBO
            </span>
            <span className="text-xl font-bold font-orbitron text-white">
              {lastRunSummary.maxCombo}x
            </span>
          </div>

          <div className="p-3 rounded-xl glass-panel border border-amber-500/30 text-left col-span-2 flex justify-between items-center">
            <div>
              <span className="text-[10px] text-amber-400 font-mono block">COINS EARNED</span>
              <span className="text-xl font-bold font-orbitron text-white">
                +{lastRunSummary.coins} COINS
              </span>
            </div>
            <Coins className="w-8 h-8 text-amber-400 animate-pulse" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-4">
          <button
            onClick={onPlayAgain}
            className="w-full py-4 rounded-xl bg-cyan-400 text-black font-orbitron font-bold text-sm hover:bg-cyan-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_#00f3ff]"
          >
            <RotateCcw className="w-5 h-5" /> RACE AGAIN
          </button>

          <button
            onClick={() => setScreen('MENU')}
            className="w-full py-3.5 rounded-xl glass-panel border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 font-orbitron font-bold text-sm transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" /> MAIN MENU
          </button>
        </div>
      </div>
    </div>
  );
};
