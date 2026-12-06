import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Play, RotateCcw, Home, Settings } from 'lucide-react';

interface PauseMenuProps {
  onResume: () => void;
  onRestart: () => void;
}

export const PauseMenu: React.FC<PauseMenuProps> = ({ onResume, onRestart }) => {
  const { setScreen } = useGameStore();

  return (
    <div className="fixed inset-0 z-50 glass-panel bg-black/80 flex items-center justify-center p-6">
      <div className="w-80 md:w-96 glass-panel p-6 rounded-2xl neon-border-cyan bg-cyan-950/90 text-center space-y-4">
        <h2 className="text-3xl font-black font-orbitron neon-text-cyan tracking-widest">
          GAME PAUSED
        </h2>
        <p className="text-xs font-mono text-cyan-300/70 uppercase">PRESS SPACE OR ESC TO RESUME</p>

        <div className="space-y-3 pt-4">
          <button
            onClick={onResume}
            className="w-full py-3.5 rounded-xl bg-cyan-400 text-black font-orbitron font-bold text-sm hover:bg-cyan-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_#00f3ff]"
          >
            <Play className="w-4 h-4 fill-current" /> RESUME RACE
          </button>

          <button
            onClick={onRestart}
            className="w-full py-3.5 rounded-xl glass-panel border border-purple-500/40 text-purple-300 hover:bg-purple-500/20 font-orbitron font-bold text-sm transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> RESTART RACE
          </button>

          <button
            onClick={() => setScreen('SETTINGS')}
            className="w-full py-3.5 rounded-xl glass-panel border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 font-orbitron font-bold text-sm transition-all flex items-center justify-center gap-2"
          >
            <Settings className="w-4 h-4" /> SETTINGS
          </button>

          <button
            onClick={() => setScreen('MENU')}
            className="w-full py-3.5 rounded-xl glass-panel border border-red-500/40 text-red-400 hover:bg-red-500/20 font-orbitron font-bold text-sm transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" /> MAIN MENU
          </button>
        </div>
      </div>
    </div>
  );
};
