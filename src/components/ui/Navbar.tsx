import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { audioEngine } from '../../engine/audio/AudioEngine';
import { Volume2, VolumeX, Coins, Settings, Home } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentScreen, setScreen, progress, updateSettings } = useGameStore();
  const [isMuted, setIsMuted] = React.useState(audioEngine.getMuted());

  const handleToggleMute = () => {
    const muted = audioEngine.toggleMute();
    setIsMuted(muted);
    updateSettings({ masterVolume: muted ? 0 : 0.8 });
  };

  const handleGoHome = () => {
    audioEngine.stopAllAudio();
    setScreen('MENU');
  };

  const handleGoSettings = () => {
    setScreen('SETTINGS');
  };

  if (currentScreen === 'PLAYING' || currentScreen === 'LOADING') {
    return null;
  }

  return (
    <nav className="w-full h-16 px-6 glass-panel fixed top-0 left-0 z-40 flex items-center justify-between border-b border-cyan-500/20">
      <div className="flex items-center gap-3 cursor-pointer" onClick={handleGoHome}>
        <h1 className="text-2xl font-extrabold tracking-wider neon-text-cyan font-orbitron">
          NEON DRIFT
        </h1>
        <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono border border-cyan-500/40">
          v1.0
        </span>
      </div>

      <div className="flex items-center gap-6">
        {/* Coins Counter */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono">
          <Coins className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="font-bold text-sm">{progress.coins}</span>
        </div>

        {/* Home Button */}
        {currentScreen !== 'MENU' && (
          <button
            onClick={handleGoHome}
            className="p-2 rounded-lg bg-cyan-950/40 hover:bg-cyan-800/40 text-cyan-400 border border-cyan-500/30 transition-all duration-200"
            title="Main Menu"
          >
            <Home className="w-5 h-5" />
          </button>
        )}

        {/* Audio Mute Toggle */}
        <button
          onClick={handleToggleMute}
          className="p-2 rounded-lg bg-purple-950/40 hover:bg-purple-800/40 text-purple-400 border border-purple-500/30 transition-all duration-200"
          title="Toggle Audio"
        >
          {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5" />}
        </button>

        {/* Settings Shortcut */}
        <button
          onClick={handleGoSettings}
          className="p-2 rounded-lg bg-cyan-950/40 hover:bg-cyan-800/40 text-cyan-400 border border-cyan-500/30 transition-all duration-200"
          title="Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
};
