import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Play, Car, Trophy, Award, Calendar, Clock, Flag, Keyboard, Smartphone, Volume2, VolumeX } from 'lucide-react';
import { audioEngine } from '../../engine/audio/AudioEngine';

export const MainMenu: React.FC = () => {
  const { setScreen, setGameMode, progress, updateSettings } = useGameStore();
  const [showControls, setShowControls] = React.useState(false);

  const bestScore = Math.max(
    progress.highScores.ENDLESS || 0,
    progress.highScores.TIME_TRIAL || 0,
    progress.highScores.DAILY_CHALLENGE || 0,
    progress.highScores.CAREER || 0
  );
  const isMuted = progress.settings.masterVolume === 0 || audioEngine.getMuted();

  const handleStartMode = (mode: 'ENDLESS' | 'TIME_TRIAL' | 'DAILY_CHALLENGE') => {
    setGameMode(mode);
    setScreen('MAP_SELECT');
  };

  const handleQuickPlay = () => {
    setGameMode('ENDLESS');
    setScreen('PLAYING');
  };

  const handleToggleSound = () => {
    const currentlyMuted = audioEngine.getMuted() || progress.settings.masterVolume === 0;
    if (currentlyMuted) {
      if (audioEngine.getMuted()) audioEngine.toggleMute();
      updateSettings({ masterVolume: 0.8 });
    } else {
      if (!audioEngine.getMuted()) audioEngine.toggleMute();
      updateSettings({ masterVolume: 0 });
    }
  };

  return (
    <div className="w-screen min-h-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-start md:justify-center relative overflow-y-auto pt-20 pb-8 px-4 md:px-6">
      {/* Dynamic Background Glow */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-purple-950/20 to-black pointer-events-none" />

      {/* Main Title Header */}
      <div className="z-10 text-center mb-4 md:mb-6">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-widest neon-text-cyan font-orbitron drop-shadow-2xl">
          NEON DRIFT
        </h1>
        <p className="text-cyan-300/80 font-mono tracking-widest text-xs md:text-sm uppercase mt-1.5">
          CYBERPUNK ARCADE DRIFT SIMULATOR
        </p>

        {/* Best Score & Quick Sound Badge */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5 font-mono text-xs">
          <div className="px-3.5 py-1.5 rounded-full glass-panel border border-amber-500/40 bg-amber-500/10 text-amber-300 flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>BEST SCORE:</span>
            <span className="font-orbitron font-bold text-white">{bestScore.toLocaleString()}</span>
          </div>

          <button
            onClick={handleToggleSound}
            className="px-3 py-1.5 rounded-full glass-panel border border-purple-500/40 bg-purple-950/30 text-purple-300 hover:bg-purple-500/20 flex items-center gap-1.5 transition-all"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-cyan-400" />}
            <span>{isMuted ? 'SOUND OFF' : 'SOUND ON'}</span>
          </button>
        </div>
      </div>

      {/* Main Action Buttons */}
      <div className="z-10 flex flex-col gap-2.5 w-full max-w-sm md:w-96">
        {/* Primary Quick Play Button */}
        <button
          onClick={handleQuickPlay}
          className="group relative px-6 py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:from-cyan-300 hover:to-blue-400 flex items-center justify-between transition-all duration-200 transform hover:scale-[1.03] active:scale-95 shadow-[0_0_25px_rgba(0,243,255,0.45)]"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-black/15 text-black">
              <Play className="w-5 h-5 fill-current" />
            </div>
            <div className="text-left">
              <span className="block text-base font-black font-orbitron">PLAY NOW</span>
              <span className="text-[10px] font-mono font-bold opacity-80">INSTANT ENDLESS RACE (ENTER)</span>
            </div>
          </div>
          <span className="text-xs font-orbitron font-black tracking-wider">GO &rarr;</span>
        </button>

        {/* Endless Mode (Track Select) */}
        <button
          onClick={() => handleStartMode('ENDLESS')}
          className="group relative px-5 py-3 rounded-xl glass-panel neon-border-cyan hover:bg-cyan-500/20 flex items-center justify-between transition-all duration-200 hover:scale-[1.02] active:scale-95"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all">
              <Play className="w-4 h-4 fill-current" />
            </div>
            <div className="text-left">
              <span className="block text-sm font-bold font-orbitron text-white">ENDLESS DRIFT</span>
              <span className="text-[10px] text-cyan-300/70 font-mono">Select track &amp; survive increasing traffic</span>
            </div>
          </div>
        </button>

        {/* Career Mode Button */}
        <button
          onClick={() => setScreen('CAREER')}
          className="group relative px-5 py-3 rounded-xl glass-panel neon-border-pink hover:bg-pink-500/20 flex items-center justify-between transition-all duration-200 hover:scale-[1.02] active:scale-95"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-pink-500/20 text-pink-400 group-hover:bg-pink-400 group-hover:text-black transition-all">
              <Flag className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-sm font-bold font-orbitron text-white">CAREER GRAND PRIX</span>
              <span className="text-[10px] text-pink-300/70 font-mono">5 Cup progression championships</span>
            </div>
          </div>
        </button>

        {/* Time Trial & Daily Challenge Row */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={() => handleStartMode('TIME_TRIAL')}
            className="group px-3.5 py-2.5 rounded-xl glass-panel neon-border-purple hover:bg-purple-500/20 flex items-center gap-2.5 transition-all hover:scale-[1.02]"
          >
            <div className="p-1.5 rounded-lg bg-purple-500/20 text-purple-400">
              <Clock className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-xs font-bold font-orbitron text-white">TIME TRIAL</span>
              <span className="text-[9px] text-purple-300/70 font-mono">Checkpoints</span>
            </div>
          </button>

          <button
            onClick={() => handleStartMode('DAILY_CHALLENGE')}
            className="group px-3.5 py-2.5 rounded-xl glass-panel neon-border-pink hover:bg-pink-500/20 flex items-center gap-2.5 transition-all hover:scale-[1.02]"
          >
            <div className="p-1.5 rounded-lg bg-pink-500/20 text-pink-400">
              <Calendar className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-xs font-bold font-orbitron text-white">DAILY RUN</span>
              <span className="text-[9px] text-pink-300/70 font-mono">Seeded map</span>
            </div>
          </button>
        </div>

        {/* Secondary Menu Links Grid */}
        <div className="grid grid-cols-4 gap-2 mt-1">
          <button
            onClick={() => setScreen('GARAGE')}
            className="p-2.5 glass-panel rounded-xl border border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-400 flex flex-col items-center gap-1 transition-all hover:scale-105"
          >
            <Car className="w-4 h-4" />
            <span className="text-[9px] font-bold font-orbitron">GARAGE</span>
          </button>

          <button
            onClick={() => setScreen('LEADERBOARD')}
            className="p-2.5 glass-panel rounded-xl border border-purple-500/30 hover:bg-purple-500/20 text-purple-400 flex flex-col items-center gap-1 transition-all hover:scale-105"
          >
            <Trophy className="w-4 h-4" />
            <span className="text-[9px] font-bold font-orbitron">SCORES</span>
          </button>

          <button
            onClick={() => setScreen('ACHIEVEMENTS')}
            className="p-2.5 glass-panel rounded-xl border border-amber-500/30 hover:bg-amber-500/20 text-amber-400 flex flex-col items-center gap-1 transition-all hover:scale-105"
          >
            <Award className="w-4 h-4" />
            <span className="text-[9px] font-bold font-orbitron">BADGES</span>
          </button>

          <button
            onClick={() => setShowControls((v) => !v)}
            className={`p-2.5 glass-panel rounded-xl border flex flex-col items-center gap-1 transition-all hover:scale-105 ${
              showControls
                ? 'border-cyan-400 bg-cyan-500/25 text-white'
                : 'border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-300'
            }`}
          >
            <Keyboard className="w-4 h-4" />
            <span className="text-[9px] font-bold font-orbitron">CONTROLS</span>
          </button>
        </div>

        {/* Collapsible / Compact Controls & Instructions Card */}
        <div className={`glass-panel rounded-xl border border-cyan-500/30 p-3 font-mono text-[11px] space-y-1.5 ${showControls ? 'block' : 'hidden sm:block'}`}>
          <div className="flex items-center justify-between text-cyan-400 font-orbitron text-[10px] font-bold border-b border-cyan-500/20 pb-1">
            <span className="flex items-center gap-1.5"><Keyboard className="w-3.5 h-3.5" /> DESKTOP &amp; MOBILE CONTROLS</span>
            <Smartphone className="w-3.5 h-3.5 text-pink-400" />
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-gray-300">
            <span><strong className="text-cyan-300">W / &uarr;</strong> Accelerate</span>
            <span><strong className="text-cyan-300">S / &darr;</strong> Brake / Rev</span>
            <span><strong className="text-cyan-300">A / D or &larr;/&rarr;</strong> Steer</span>
            <span><strong className="text-pink-400">SHIFT</strong> Nitro Boost</span>
            <span><strong className="text-amber-300">SPACE</strong> Pause / Resume</span>
            <span><strong className="text-amber-300">ENTER</strong> Start / Restart</span>
          </div>
          <p className="text-[10px] text-gray-400 pt-0.5">
            Mobile: Use on-screen Steer, Gas/Brake, Drift &amp; Nitro pads. Dodge traffic &amp; barriers, grab coins &amp; speed pads!
          </p>
        </div>
      </div>
    </div>
  );
};
