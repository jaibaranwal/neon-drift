import React from 'react';
import { inputManager } from '../../engine/input/InputManager';
import { Zap, Disc } from 'lucide-react';

export const TouchControls: React.FC = () => {
  const [activeSteer, setActiveSteer] = React.useState<number>(0);
  const [isHandbrake, setIsHandbrake] = React.useState(false);
  const [isNitro, setIsNitro] = React.useState(false);

  const handleSteer = (dir: number) => {
    setActiveSteer(dir);
    inputManager.setTouchSteer(dir);
    inputManager.setTouchThrottle(1); // Auto throttle on mobile touch steer
  };

  const handleSteerEnd = () => {
    setActiveSteer(0);
    inputManager.setTouchSteer(0);
    inputManager.setTouchThrottle(0);
  };

  const handleHandbrakeStart = () => {
    setIsHandbrake(true);
    inputManager.setTouchHandbrake(true);
  };

  const handleHandbrakeEnd = () => {
    setIsHandbrake(false);
    inputManager.setTouchHandbrake(false);
  };

  const handleNitroStart = () => {
    setIsNitro(true);
    inputManager.setTouchNitro(true);
  };

  const handleNitroEnd = () => {
    setIsNitro(false);
    inputManager.setTouchNitro(false);
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-30 flex items-end justify-between p-4 md:p-6 select-none pb-6">
      {/* Steering Buttons (Left Side) */}
      <div className="flex gap-3 pointer-events-auto">
        <button
          onTouchStart={() => handleSteer(-1)}
          onTouchEnd={handleSteerEnd}
          onMouseDown={() => handleSteer(-1)}
          onMouseUp={handleSteerEnd}
          className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl glass-panel border border-cyan-500/40 flex items-center justify-center text-2xl md:text-3xl font-extrabold font-orbitron transition-all ${
            activeSteer === -1 ? 'bg-cyan-500/40 scale-95 shadow-[0_0_20px_#00f3ff]' : 'bg-cyan-950/40 text-cyan-300'
          }`}
        >
          &lt;
        </button>

        <button
          onTouchStart={() => handleSteer(1)}
          onTouchEnd={handleSteerEnd}
          onMouseDown={() => handleSteer(1)}
          onMouseUp={handleSteerEnd}
          className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl glass-panel border border-cyan-500/40 flex items-center justify-center text-2xl md:text-3xl font-extrabold font-orbitron transition-all ${
            activeSteer === 1 ? 'bg-cyan-500/40 scale-95 shadow-[0_0_20px_#00f3ff]' : 'bg-cyan-950/40 text-cyan-300'
          }`}
        >
          &gt;
        </button>
      </div>

      {/* Action Buttons (Right Side: Drift & Nitro) */}
      <div className="flex gap-3 pointer-events-auto">
        {/* Handbrake Drift Button */}
        <button
          onTouchStart={handleHandbrakeStart}
          onTouchEnd={handleHandbrakeEnd}
          onMouseDown={handleHandbrakeStart}
          onMouseUp={handleHandbrakeEnd}
          className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl glass-panel border border-pink-500/40 flex flex-col items-center justify-center text-pink-300 transition-all ${
            isHandbrake ? 'bg-pink-500/40 scale-95 shadow-[0_0_20px_#ff007f]' : 'bg-pink-950/40'
          }`}
        >
          <Disc className="w-5 h-5 md:w-7 md:h-7 mb-0.5" />
          <span className="text-[9px] md:text-[10px] font-bold font-orbitron">DRIFT</span>
        </button>

        {/* Nitro Boost Button */}
        <button
          onTouchStart={handleNitroStart}
          onTouchEnd={handleNitroEnd}
          onMouseDown={handleNitroStart}
          onMouseUp={handleNitroEnd}
          className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl glass-panel border border-amber-500/40 flex flex-col items-center justify-center text-amber-300 transition-all ${
            isNitro ? 'bg-amber-500/40 scale-95 shadow-[0_0_20px_#ffaa00]' : 'bg-amber-950/40'
          }`}
        >
          <Zap className="w-5 h-5 md:w-7 md:h-7 mb-0.5 animate-pulse" />
          <span className="text-[9px] md:text-[10px] font-bold font-orbitron">NITRO</span>
        </button>
      </div>
    </div>
  );
};
