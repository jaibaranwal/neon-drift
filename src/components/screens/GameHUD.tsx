import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Pause, Zap, Coins, Clock } from 'lucide-react';

interface GameHUDProps {
  onPause: () => void;
  timeRemaining?: number;
}

export const GameHUD: React.FC<GameHUDProps> = ({ onPause, timeRemaining }) => {
  const { liveScore, liveMultiplier, liveSpeedKmh, liveNitro, liveCoins, gameMode } = useGameStore();

  return (
    <div className="fixed inset-0 pointer-events-none z-20 flex flex-col justify-between p-4 md:p-6 select-none font-mono">
      {/* Top Header Row (Score, Multiplier, Speedometer, Pause, Time) */}
      <div className="flex justify-between items-start pointer-events-auto gap-2">
        {/* Score & Multiplier */}
        <div className="glass-panel p-3 md:p-4 rounded-2xl neon-border-cyan bg-cyan-950/50">
          <p className="text-[10px] md:text-xs text-cyan-400 uppercase tracking-widest">DRIFT SCORE</p>
          <h2 className="text-xl md:text-3xl font-extrabold font-orbitron text-white tracking-wider">
            {liveScore.toLocaleString()}
          </h2>
          {liveMultiplier > 1 && (
            <div className="mt-1 inline-block px-2 py-0.5 rounded-full bg-pink-500/20 border border-pink-500/40 text-pink-400 text-[10px] md:text-xs font-bold font-orbitron animate-pulse">
              {liveMultiplier}x COMBO
            </div>
          )}
        </div>

        {/* Center Mode / Time Clock */}
        {gameMode === 'TIME_TRIAL' && (
          <div className="glass-panel px-4 py-2 md:px-6 md:py-3 rounded-2xl neon-border-pink bg-pink-950/50 text-center">
            <p className="text-[10px] md:text-xs text-pink-400 uppercase tracking-widest flex items-center justify-center gap-1">
              <Clock className="w-3.5 h-3.5" /> TIME
            </p>
            <h3 className="text-lg md:text-2xl font-black font-orbitron text-white mt-0.5">
              {timeRemaining !== undefined ? timeRemaining : 0}s
            </h3>
          </div>
        )}

        {/* Speedometer & Nitro Bar (Positioned Top Right on Mobile to avoid Touch Controls overlap!) */}
        <div className="flex items-center gap-2">
          {/* Compact Speedometer */}
          <div className="glass-panel px-3 py-2 rounded-xl border border-purple-500/30 bg-purple-950/40">
            <span className="text-[10px] text-purple-400 uppercase block">KM/H</span>
            <span className="text-lg md:text-2xl font-black font-orbitron text-white">{liveSpeedKmh}</span>
          </div>

          {/* Compact Nitro Meter */}
          <div className="glass-panel p-2 md:p-3 rounded-xl border border-amber-500/30 bg-amber-950/40 w-28 md:w-48">
            <div className="flex justify-between items-center text-[10px] text-amber-400 mb-1 font-orbitron font-bold">
              <span className="flex items-center gap-1"><Zap className="w-3 h-3 animate-pulse" /> NITRO</span>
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
            className="p-2.5 md:p-3 rounded-xl glass-panel neon-border-cyan bg-cyan-950/50 text-cyan-400 hover:bg-cyan-800/40 transition-all pointer-events-auto shadow-[0_0_15px_#00f3ff]"
            title="Pause Game"
          >
            <Pause className="w-4 h-4 md:w-5 md:h-5 fill-current" />
          </button>
        </div>
      </div>

      {/* Coins Bottom Right Overlay */}
      <div className="flex justify-end pointer-events-none mb-24 md:mb-0">
        <div className="glass-panel px-3 py-1.5 rounded-xl border border-amber-500/30 flex items-center gap-1.5 text-amber-300 text-xs">
          <Coins className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-bold">{liveCoins}</span>
        </div>
      </div>
    </div>
  );
};
