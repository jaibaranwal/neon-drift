import React from 'react';
import { useGameStore } from '../../store/useGameStore';

export const LoadingScreen: React.FC = () => {
  const { initSaveData } = useGameStore();
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          initSaveData();
          return 100;
        }
        return prev + 5;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [initSaveData]);

  return (
    <div className="w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/30 via-black to-black pointer-events-none" />

      {/* Cyberpunk Animated Logo */}
      <div className="z-10 text-center space-y-4">
        <h1 className="text-6xl font-black tracking-widest neon-text-cyan font-orbitron animate-pulse">
          NEON DRIFT
        </h1>
        <p className="text-sm text-cyan-300/80 tracking-widest font-mono uppercase">
          Initializing Synthwave Physics Engine...
        </p>

        {/* Progress Bar Container */}
        <div className="w-80 h-3 glass-panel rounded-full overflow-hidden p-0.5 border border-cyan-500/40 shadow-[0_0_15px_rgba(0,243,255,0.3)] mx-auto mt-8">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full transition-all duration-75 shadow-[0_0_10px_#00f3ff]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between w-80 text-xs font-mono text-cyan-400/60 mx-auto pt-1">
          <span>SYSTEM READY</span>
          <span>{progress}%</span>
        </div>
      </div>
    </div>
  );
};
