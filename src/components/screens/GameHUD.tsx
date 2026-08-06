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
    <div className="fixed inset-0 pointer-events-none z-20 flex flex-col justify-between p-6 select-none font-mono">
      {/* Top Header Row (Score, Multiplier, Pause, Time) */}
      <div className="flex justify-between items-start pointer-events-auto">
        {/* Score & Multiplier */}
        <div className="glass-panel p-4 rounded-2xl neon-border-cyan bg-cyan-950/40">
          <p className="text-xs text-cyan-400 uppercase tracking-widest">DRIFT SCORE</p>
          <h2 className="text-3xl font-extrabold font-orbitron text-white tracking-wider">
            {liveScore.toLocaleString()}
          </h2>
          {liveMultiplier > 1 && (
            <div className="mt-1 inline-block px-2.5 py-0.5 rounded-full bg-pink-500/20 border border-pink-500/40 text-pink-400 text-xs font-bold font-orbitron animate-pulse">
              {liveMultiplier}x COMBO MULTIPLIER
            </div>
          )}
        </div>

        {/* Center Mode / Time Clock */}
        {gameMode === 'TIME_TRIAL' && (
          <div className="glass-panel px-6 py-3 rounded-2xl neon-border-pink bg-pink-950/40 text-center">
            <p className="text-xs text-pink-400 uppercase tracking-widest flex items-center justify-center gap-1.5">
              <Clock className="w-4 h-4" /> TIME REMAINING
            </p>
            <h3 className="text-2xl font-black font-orbitron text-white mt-0.5">
              {timeRemaining !== undefined ? timeRemaining : 0}s
            </h3>
          </div>
        )}

        {/* Pause & Coins */}
        <div className="flex items-center gap-3">
          <div className="glass-panel px-4 py-2 rounded-xl border border-amber-500/30 flex items-center gap-2 text-amber-300">
            <Coins className="w-4 h-4 text-amber-400" />
            <span className="font-bold">{liveCoins}</span>
          </div>

          <button
            onClick={onPause}
            className="p-3 rounded-xl glass-panel neon-border-cyan bg-cyan-950/50 text-cyan-400 hover:bg-cyan-800/40 transition-all pointer-events-auto shadow-[0_0_15px_#00f3ff]"
            title="Pause Game"
          >
            <Pause className="w-5 h-5 fill-current" />
          </button>
        </div>
      </div>

      {/* Bottom Row (Speedometer & Nitro Bar) */}
      <div className="flex justify-between items-end">
        {/* Speedometer Gauge */}
        <div className="glass-panel p-4 rounded-2xl border border-purple-500/30 bg-purple-950/30">
          <p className="text-xs text-purple-400 uppercase tracking-widest">VELOCITY</p>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-black font-orbitron text-white">{liveSpeedKmh}</span>
            <span className="text-xs text-purple-300">KM/H</span>
          </div>
        </div>

        {/* Nitro Boost Bar */}
        <div className="glass-panel p-4 rounded-2xl border border-amber-500/30 bg-amber-950/30 w-64">
          <div className="flex justify-between items-center text-xs text-amber-400 mb-1.5 font-orbitron font-bold">
            <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 animate-pulse" /> NITRO BOOST</span>
            <span>{Math.floor(liveNitro)}%</span>
          </div>
          <div className="h-3 bg-gray-900 rounded-full overflow-hidden border border-amber-500/40 p-0.5">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-pink-500 rounded-full transition-all shadow-[0_0_10px_#ffaa00]"
              style={{ width: `${liveNitro}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
