import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Trophy, Calendar } from 'lucide-react';
import { GameMode } from '../../types/game';

export const LeaderboardScreen: React.FC = () => {
  const { leaderboard } = useGameStore();
  const [filterMode, setFilterMode] = React.useState<GameMode>('ENDLESS');

  const filtered = leaderboard.filter((entry) => entry.mode === filterMode);

  return (
    <div className="w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-start md:justify-center relative overflow-y-auto pt-20 pb-8 px-4 md:px-6">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-950/30 via-black to-black pointer-events-none" />

      <div className="z-10 w-full max-w-2xl glass-panel p-6 rounded-2xl neon-border-purple bg-purple-950/30">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-extrabold font-orbitron neon-text-purple tracking-wider flex items-center gap-2">
              <Trophy className="w-7 h-7 text-amber-400" /> LEADERBOARD
            </h2>
            <p className="text-xs font-mono text-purple-300/70 uppercase">TOP PERSISTENT HIGH SCORES</p>
          </div>

          {/* Mode Selector Tabs */}
          <div className="flex gap-2 font-mono text-xs">
            {(['ENDLESS', 'TIME_TRIAL', 'DAILY_CHALLENGE'] as GameMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setFilterMode(mode)}
                className={`px-3 py-1.5 rounded-lg border transition-all ${
                  filterMode === mode
                    ? 'border-purple-400 bg-purple-500/30 text-purple-200 font-bold'
                    : 'border-purple-500/20 text-gray-400 hover:text-white'
                }`}
              >
                {mode.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* High Scores List */}
        <div className="space-y-2 font-mono max-h-96 overflow-y-auto pr-1">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-gray-500 text-sm">
              No high scores logged for this mode yet. Start a race!
            </div>
          ) : (
            filtered.map((entry, idx) => (
              <div
                key={entry.id}
                className={`p-3 rounded-xl flex items-center justify-between border transition-all ${
                  idx === 0
                    ? 'border-amber-500/50 bg-amber-500/10 text-amber-300'
                    : idx === 1
                    ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300'
                    : idx === 2
                    ? 'border-pink-500/40 bg-pink-500/10 text-pink-300'
                    : 'border-gray-800 bg-gray-900/30 text-gray-300'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="font-bold text-lg font-orbitron w-6 text-center">
                    #{idx + 1}
                  </span>
                  <div>
                    <span className="font-bold font-orbitron text-sm block">{entry.playerName}</span>
                    <span className="text-[10px] text-gray-400 flex items-center gap-2">
                      <span>VEHICLE: {entry.vehicleId.toUpperCase()}</span>
                      <span>•</span>
                      <span>MAX COMBO: {entry.maxCombo}x</span>
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-bold text-lg font-orbitron block">{entry.score.toLocaleString()}</span>
                  <span className="text-[10px] text-gray-400 flex items-center justify-end gap-1">
                    <Calendar className="w-3 h-3" /> {entry.date}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
