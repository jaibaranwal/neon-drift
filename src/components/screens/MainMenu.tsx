import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Play, Car, Trophy, Award, Calendar, Clock, Flag } from 'lucide-react';

export const MainMenu: React.FC = () => {
  const { setScreen, setGameMode } = useGameStore();

  const handleStartMode = (mode: 'ENDLESS' | 'TIME_TRIAL' | 'DAILY_CHALLENGE') => {
    setGameMode(mode);
    setScreen('MAP_SELECT');
  };

  return (
    <div className="w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden pt-16 p-6">
      {/* Dynamic Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-purple-950/20 to-black pointer-events-none" />

      {/* Main Title Header */}
      <div className="z-10 text-center mb-6">
        <h1 className="text-6xl md:text-7xl font-black tracking-widest neon-text-cyan font-orbitron drop-shadow-2xl">
          NEON DRIFT
        </h1>
        <p className="text-cyan-300/80 font-mono tracking-widest text-sm uppercase mt-2">
          CYBERPUNK ARCADE DRIFT SIMULATOR
        </p>
      </div>

      {/* Main Action Buttons */}
      <div className="z-10 flex flex-col gap-3 w-80 md:w-96">
        {/* Career Mode Button */}
        <button
          onClick={() => setScreen('CAREER')}
          className="group relative px-6 py-3.5 rounded-xl glass-panel neon-border-pink hover:bg-pink-500/20 flex items-center justify-between transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,0,127,0.3)]"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-pink-500/20 text-pink-400 group-hover:bg-pink-400 group-hover:text-black transition-all">
              <Flag className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="block text-base font-bold font-orbitron text-white">CAREER GRAND PRIX</span>
              <span className="text-[10px] text-pink-300/70 font-mono">5 Cup progression championships</span>
            </div>
          </div>
        </button>

        {/* Endless Mode Button */}
        <button
          onClick={() => handleStartMode('ENDLESS')}
          className="group relative px-6 py-3.5 rounded-xl glass-panel neon-border-cyan hover:bg-cyan-500/20 flex items-center justify-between transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,243,255,0.2)]"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all">
              <Play className="w-5 h-5 fill-current" />
            </div>
            <div className="text-left">
              <span className="block text-base font-bold font-orbitron text-white">ENDLESS DRIFT</span>
              <span className="text-[10px] text-cyan-300/70 font-mono">Endless raceway with increasing heat</span>
            </div>
          </div>
        </button>

        {/* Time Trial Button */}
        <button
          onClick={() => handleStartMode('TIME_TRIAL')}
          className="group relative px-6 py-3.5 rounded-xl glass-panel neon-border-purple hover:bg-purple-500/20 flex items-center justify-between transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(157,78,221,0.2)]"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400 group-hover:bg-purple-400 group-hover:text-black transition-all">
              <Clock className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="block text-base font-bold font-orbitron text-white">TIME TRIAL</span>
              <span className="text-[10px] text-purple-300/70 font-mono">Checkpoint racing against the clock</span>
            </div>
          </div>
        </button>

        {/* Daily Challenge Button */}
        <button
          onClick={() => handleStartMode('DAILY_CHALLENGE')}
          className="group relative px-6 py-3.5 rounded-xl glass-panel neon-border-pink hover:bg-pink-500/20 flex items-center justify-between transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,0,127,0.2)]"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-pink-500/20 text-pink-400 group-hover:bg-pink-400 group-hover:text-black transition-all">
              <Calendar className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="block text-base font-bold font-orbitron text-white">DAILY CHALLENGE</span>
              <span className="text-[10px] text-pink-300/70 font-mono">Today&apos;s seeded track &amp; rewards</span>
            </div>
          </div>
        </button>

        {/* Secondary Menu Links Grid */}
        <div className="grid grid-cols-3 gap-3 mt-2">
          <button
            onClick={() => setScreen('GARAGE')}
            className="p-2.5 glass-panel rounded-xl border border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-400 flex flex-col items-center gap-1 transition-all hover:scale-105"
          >
            <Car className="w-4 h-4" />
            <span className="text-[10px] font-bold font-orbitron">GARAGE</span>
          </button>

          <button
            onClick={() => setScreen('LEADERBOARD')}
            className="p-2.5 glass-panel rounded-xl border border-purple-500/30 hover:bg-purple-500/20 text-purple-400 flex flex-col items-center gap-1 transition-all hover:scale-105"
          >
            <Trophy className="w-4 h-4" />
            <span className="text-[10px] font-bold font-orbitron">SCORES</span>
          </button>

          <button
            onClick={() => setScreen('ACHIEVEMENTS')}
            className="p-2.5 glass-panel rounded-xl border border-amber-500/30 hover:bg-amber-500/20 text-amber-400 flex flex-col items-center gap-1 transition-all hover:scale-105"
          >
            <Award className="w-4 h-4" />
            <span className="text-[10px] font-bold font-orbitron">BADGES</span>
          </button>
        </div>
      </div>
    </div>
  );
};
