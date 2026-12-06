import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { TRACKS } from '../../data/gameData';
import { Flag, Play } from 'lucide-react';

export const MapSelectScreen: React.FC = () => {
  const { setScreen, gameMode, selectedTrackId, selectTrack } = useGameStore();

  const handleLaunchGame = (trackId: string) => {
    selectTrack(trackId);
    setScreen('PLAYING');
  };

  return (
    <div className="w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-start md:justify-center relative overflow-y-auto pt-20 pb-8 px-4 md:px-6">
      {/* Background glow */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-950/30 via-black to-black pointer-events-none" />

      {/* Screen Title */}
      <div className="z-10 text-center mb-6">
        <h2 className="text-4xl font-extrabold tracking-wider neon-text-cyan font-orbitron">
          SELECT RACEWAY
        </h2>
        <p className="text-xs text-cyan-300/80 font-mono tracking-widest uppercase mt-1">
          MODE: {gameMode} // CHOOSE NEON ENVIRONMENT
        </p>
      </div>

      {/* Map Cards Grid */}
      <div className="z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl">
        {TRACKS.map((t) => {
          const isSelected = selectedTrackId === t.id;

          return (
            <div
              key={t.id}
              onClick={() => selectTrack(t.id)}
              className={`p-5 rounded-2xl glass-panel border cursor-pointer transition-all duration-300 hover:scale-105 flex flex-col justify-between ${
                isSelected
                  ? 'border-cyan-400 bg-cyan-950/40 shadow-[0_0_25px_rgba(0,243,255,0.4)]'
                  : 'border-purple-500/30 bg-purple-950/10 hover:border-purple-400'
              }`}
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                    {t.difficulty}
                  </span>
                  <Flag className="w-4 h-4 text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold font-orbitron text-white mb-2">{t.name}</h3>
                <p className="text-xs text-gray-400 font-mono leading-relaxed mb-4">{t.description}</p>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleLaunchGame(t.id);
                }}
                className="w-full py-3 rounded-xl bg-cyan-400 text-black font-orbitron font-bold text-sm hover:bg-cyan-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_#00f3ff]"
              >
                <Play className="w-4 h-4 fill-current" /> RACE NOW
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
