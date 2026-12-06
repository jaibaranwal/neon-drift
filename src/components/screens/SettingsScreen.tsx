import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { audioEngine } from '../../engine/audio/AudioEngine';
import { Settings, Volume2, Monitor, Trash2, ArrowLeft } from 'lucide-react';

export const SettingsScreen: React.FC = () => {
  const { progress, updateSettings, resetAllProgress, setScreen } = useGameStore();

  const handleMasterVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    audioEngine.setVolumes(val, progress.settings.sfxVolume, progress.settings.musicVolume);
    updateSettings({ masterVolume: val });
  };

  const handleSfxVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    audioEngine.setVolumes(progress.settings.masterVolume, val, progress.settings.musicVolume);
    updateSettings({ sfxVolume: val });
  };

  const handleMusicVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    audioEngine.setVolumes(progress.settings.masterVolume, progress.settings.sfxVolume, val);
    updateSettings({ musicVolume: val });
  };

  const handleReset = async () => {
    if (confirm('Are you sure you want to reset all progress, scores, and unlocked vehicles?')) {
      await resetAllProgress();
      alert('Progress reset complete.');
    }
  };

  return (
    <div className="w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-start md:justify-center relative overflow-y-auto pt-20 pb-8 px-4 md:px-6">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-950/30 via-black to-black pointer-events-none" />

      <div className="z-10 w-full max-w-xl glass-panel p-6 rounded-2xl neon-border-cyan bg-cyan-950/30 font-mono space-y-6">
        <div className="flex justify-between items-center border-b border-cyan-500/20 pb-4">
          <h2 className="text-2xl font-extrabold font-orbitron neon-text-cyan tracking-wider flex items-center gap-2">
            <Settings className="w-6 h-6" /> SYSTEM SETTINGS
          </h2>
          <button
            onClick={() => setScreen('MENU')}
            className="p-2 rounded-lg glass-panel border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 text-xs flex items-center gap-1.5 font-orbitron"
          >
            <ArrowLeft className="w-4 h-4" /> BACK
          </button>
        </div>

        {/* Audio Settings */}
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-widest text-cyan-400 font-orbitron flex items-center gap-2">
            <Volume2 className="w-4 h-4" /> AUDIO SYNTHESIZER
          </h3>

          <div>
            <div className="flex justify-between text-xs text-gray-300 mb-1">
              <span>MASTER VOLUME</span>
              <span>{Math.round(progress.settings.masterVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={progress.settings.masterVolume}
              onChange={handleMasterVolume}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs text-gray-300 mb-1">
              <span>SFX VOLUME</span>
              <span>{Math.round(progress.settings.sfxVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={progress.settings.sfxVolume}
              onChange={handleSfxVolume}
              className="w-full accent-purple-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs text-gray-300 mb-1">
              <span>SYNTHWAVE MUSIC VOLUME</span>
              <span>{Math.round(progress.settings.musicVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={progress.settings.musicVolume}
              onChange={handleMusicVolume}
              className="w-full accent-pink-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Graphics Quality */}
        <div className="space-y-3 pt-2 border-t border-cyan-500/20">
          <h3 className="text-xs uppercase tracking-widest text-cyan-400 font-orbitron flex items-center gap-2">
            <Monitor className="w-4 h-4" /> VISUAL EFFECTS
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex items-center justify-between p-3 rounded-xl glass-panel border border-cyan-500/30 text-xs cursor-pointer">
              <span>NEON BLOOM GLOW</span>
              <input
                type="checkbox"
                checked={progress.settings.bloomEnabled}
                onChange={(e) => updateSettings({ bloomEnabled: e.target.checked })}
                className="accent-cyan-400 w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl glass-panel border border-cyan-500/30 text-xs cursor-pointer">
              <span>PARTICLE SMOKE &amp; NITRO</span>
              <input
                type="checkbox"
                checked={progress.settings.particlesEnabled}
                onChange={(e) => updateSettings({ particlesEnabled: e.target.checked })}
                className="accent-cyan-400 w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl glass-panel border border-cyan-500/30 text-xs cursor-pointer">
              <span>SCREEN SHAKE IMPULSE</span>
              <input
                type="checkbox"
                checked={progress.settings.screenShakeEnabled}
                onChange={(e) => updateSettings({ screenShakeEnabled: e.target.checked })}
                className="accent-cyan-400 w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl glass-panel border border-cyan-500/30 text-xs cursor-pointer">
              <span>ON-SCREEN TOUCH CONTROLS</span>
              <input
                type="checkbox"
                checked={progress.settings.touchControlsEnabled}
                onChange={(e) => updateSettings({ touchControlsEnabled: e.target.checked })}
                className="accent-cyan-400 w-4 h-4 cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Data Reset */}
        <div className="pt-2 border-t border-red-500/20">
          <button
            onClick={handleReset}
            className="w-full py-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30 text-xs font-orbitron font-bold flex items-center justify-center gap-2 transition-all"
          >
            <Trash2 className="w-4 h-4" /> RESET ALL PLAYER DATA &amp; HIGH SCORES
          </button>
        </div>
      </div>
    </div>
  );
};
