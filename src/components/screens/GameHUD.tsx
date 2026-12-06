import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Pause, Zap, Coins, Clock, Trophy, Navigation } from 'lucide-react';

interface GameHUDProps {
  onPause: () => void;
  timeRemaining?: number;
}

export const GameHUD: React.FC<GameHUDProps> = ({ onPause, timeRemaining }) => {
  const {
    liveScore,
    liveMultiplier,
    liveSpeedKmh,
    liveNitro,
    liveCoins,
    liveDistance,
    gameMode,
    progress,
  } = useGameStore();

  const bestScore = Math.max(progress.highScores[gameMode] || 0, liveScore);
  const formattedDistance =
    liveDistance >= 1000 ? `${(liveDistance / 1000).toFixed(2)} km` : `${liveDistance} m`;

  return (
    <div className="fixed inset-0 pointer-events-none z-20 flex flex-col justify-between p-3 sm:p-4 md:p-6 select-none font-mono">
      {/* Top Header Row */}
      <div className="flex justify-between items-start gap-2">
        {/* Score, Best Score, Distance & Multiplier */}
        <div className="glass-panel p-2.5 sm:p-3 md:p-4 rounded-2xl neon-border-cyan bg-cyan-950/60 min-w-[140px] sm:min-w-[180px]">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] md:text-xs text-cyan-400 uppercase tracking-widest">SCORE</p>
            <span className="text-[10px] text-amber-300/90 flex items-center gap-1">
              <Trophy className="w-3 h-3 text-amber-400" />
              {bestScore.toLocaleString()}
            </span>
          </div>
          <h2 className="text-xl md:text-3xl font-extrabold font-orbitron text-white tracking-wider">
            {liveScore.toLocaleString()}
          </h2>
          <div className="mt-1 flex items-center gap-2 flex-wrap">
            <span className="text-[10px] md:text-xs text-purple-300 flex items-center gap-1">
              <Navigation className="w-3 h-3 text-purple-400" />
              {formattedDistance}
            </span>
            <span className="text-[10px] md:text-xs text-amber-300 flex items-center gap-1">
              <Coins className="w-3 h-3 text-amber-400" />
              {liveCoins}
            </span>
            {liveMultiplier > 1 && (
              <span className="px-2 py-0.5 rounded-full bg-pink-500/25 border border-pink-500/50 text-pink-300 text-[10px] font-bold font-orbitron">
                {liveMultiplier}x
              </span>
            )}
          </div>
        </div>

        {/* Center Mode / Time Clock */}
        {gameMode === 'TIME_TRIAL' && (
          <div className="glass-panel px-3 py-2 md:px-6 md:py-3 rounded-2xl neon-border-pink bg-pink-950/60 text-center">
            <p className="text-[10px] md:text-xs text-pink-400 uppercase tracking-widest flex items-center justify-center gap-1">
              <Clock className="w-3.5 h-3.5" /> TIME
            </p>
            <h3 className="text-lg md:text-2xl font-black font-orbitron text-white mt-0.5">
              {timeRemaining !== undefined ? timeRemaining : 0}s
            </h3>
          </div>
        )}

        {/* Speedometer, Nitro Bar & Pause Button */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Compact Speedometer */}
          <div className="glass-panel px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border border-purple-500/40 bg-purple-950/50 text-right">
            <span className="text-[9px] sm:text-[10px] text-purple-300 uppercase block">KM/H</span>
            <span className="text-base sm:text-lg md:text-2xl font-black font-orbitron text-white">
              {liveSpeedKmh}
            </span>
          </div>

          {/* Compact Nitro Meter */}
          <div className="glass-panel p-2 md:p-3 rounded-xl border border-amber-500/40 bg-amber-950/50 w-24 sm:w-28 md:w-44">
            <div className="flex justify-between items-center text-[9px] sm:text-[10px] text-amber-300 mb-1 font-orbitron font-bold">
              <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> NITRO</span>
              <span>{Math.floor(liveNitro)}%</span>
            </div>
            <div className="h-2 bg-gray-900 rounded-full overflow-hidden border border-amber-500/40">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-pink-500 rounded-full transition-all shadow-[0_0_10px_#ffaa00]"
                style={{ width: `${liveNitro}%` }}
              />
            </div>
          </div>

          {/* Pause Button */}
          <button
            onClick={onPause}
            aria-label="Pause Game"
            className="p-2.5 md:p-3 rounded-xl glass-panel neon-border-cyan bg-cyan-950/60 text-cyan-300 hover:bg-cyan-800/50 transition-all pointer-events-auto shadow-[0_0_15px_rgba(0,243,255,0.4)] cursor-pointer"
            title="Pause Game (Space / Esc)"
          >
            <Pause className="w-4 h-4 md:w-5 md:h-5 fill-current" />
          </button>
        </div>
      </div>

      {/* Subtle Bottom Desktop Control Hint (hidden on mobile where TouchControls appear) */}
      <div className="hidden md:flex justify-center pointer-events-none">
        <div className="px-3 py-1 rounded-full glass-panel border border-cyan-500/20 text-[10px] text-cyan-300/70">
          WASD / ARROWS: DRIVE &bull; SHIFT: NITRO &bull; C: DRIFT &bull; SPACE: PAUSE
        </div>
      </div>
    </div>
  );
};
