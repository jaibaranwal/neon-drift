import React from 'react';
import { inputManager } from '../../engine/input/InputManager';
import { Zap, Disc, ArrowUp, ArrowDown } from 'lucide-react';

export const TouchControls: React.FC = () => {
  const [activeSteer, setActiveSteer] = React.useState<number>(0);
  const [isGas, setIsGas] = React.useState(false);
  const [isBrake, setIsBrake] = React.useState(false);
  const [isHandbrake, setIsHandbrake] = React.useState(false);
  const [isNitro, setIsNitro] = React.useState(false);

  React.useEffect(() => {
    return () => {
      inputManager.setTouchSteer(0);
      inputManager.setTouchThrottle(0);
      inputManager.setTouchBrake(0);
      inputManager.setTouchHandbrake(false);
      inputManager.setTouchNitro(false);
    };
  }, []);

  const handleSteerStart = (dir: number) => (e: React.PointerEvent) => {
    e.preventDefault();
    setActiveSteer(dir);
    inputManager.setTouchSteer(dir);
    // Auto-throttle when steering unless actively braking
    if (!isBrake) {
      inputManager.setTouchThrottle(1);
    }
  };

  const handleSteerEnd = (e: React.PointerEvent) => {
    e.preventDefault();
    setActiveSteer(0);
    inputManager.setTouchSteer(0);
    if (!isGas) {
      inputManager.setTouchThrottle(0);
    }
  };

  const handleGasStart = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsGas(true);
    inputManager.setTouchThrottle(1);
  };

  const handleGasEnd = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsGas(false);
    if (activeSteer === 0) {
      inputManager.setTouchThrottle(0);
    }
  };

  const handleBrakeStart = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsBrake(true);
    inputManager.setTouchBrake(1);
  };

  const handleBrakeEnd = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsBrake(false);
    inputManager.setTouchBrake(0);
  };

  const handleHandbrakeStart = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsHandbrake(true);
    inputManager.setTouchHandbrake(true);
  };

  const handleHandbrakeEnd = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsHandbrake(false);
    inputManager.setTouchHandbrake(false);
  };

  const handleNitroStart = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsNitro(true);
    inputManager.setTouchNitro(true);
  };

  const handleNitroEnd = (e: React.PointerEvent) => {
    e.preventDefault();
    setIsNitro(false);
    inputManager.setTouchNitro(false);
  };

  return (
    <div
      className="fixed inset-x-0 bottom-0 pointer-events-none z-30 flex items-end justify-between p-3 sm:p-5 select-none touch-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* Left Side: Steer Left & Right */}
      <div className="flex gap-2.5 sm:gap-3 pointer-events-auto touch-none">
        <button
          type="button"
          aria-label="Steer Left"
          onPointerDown={handleSteerStart(-1)}
          onPointerUp={handleSteerEnd}
          onPointerCancel={handleSteerEnd}
          onPointerLeave={handleSteerEnd}
          className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl glass-panel border border-cyan-500/50 flex items-center justify-center text-2xl sm:text-3xl font-extrabold font-orbitron touch-none transition-transform ${
            activeSteer === -1 ? 'bg-cyan-500/45 scale-95 shadow-[0_0_20px_#00f3ff] text-white' : 'bg-cyan-950/55 text-cyan-300'
          }`}
        >
          &lt;
        </button>

        <button
          type="button"
          aria-label="Steer Right"
          onPointerDown={handleSteerStart(1)}
          onPointerUp={handleSteerEnd}
          onPointerCancel={handleSteerEnd}
          onPointerLeave={handleSteerEnd}
          className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl glass-panel border border-cyan-500/50 flex items-center justify-center text-2xl sm:text-3xl font-extrabold font-orbitron touch-none transition-transform ${
            activeSteer === 1 ? 'bg-cyan-500/45 scale-95 shadow-[0_0_20px_#00f3ff] text-white' : 'bg-cyan-950/55 text-cyan-300'
          }`}
        >
          &gt;
        </button>
      </div>

      {/* Right Side: Gas / Brake / Drift / Nitro compact pad */}
      <div className="grid grid-cols-2 gap-2 pointer-events-auto touch-none">
        <button
          type="button"
          aria-label="Drift"
          onPointerDown={handleHandbrakeStart}
          onPointerUp={handleHandbrakeEnd}
          onPointerCancel={handleHandbrakeEnd}
          onPointerLeave={handleHandbrakeEnd}
          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl glass-panel border border-pink-500/50 flex flex-col items-center justify-center text-pink-300 touch-none transition-transform ${
            isHandbrake ? 'bg-pink-500/45 scale-95 shadow-[0_0_16px_#ff007f]' : 'bg-pink-950/50'
          }`}
        >
          <Disc className="w-4 h-4 sm:w-5 sm:h-5 mb-0.5" />
          <span className="text-[9px] font-bold font-orbitron">DRIFT</span>
        </button>

        <button
          type="button"
          aria-label="Nitro Boost"
          onPointerDown={handleNitroStart}
          onPointerUp={handleNitroEnd}
          onPointerCancel={handleNitroEnd}
          onPointerLeave={handleNitroEnd}
          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl glass-panel border border-amber-500/50 flex flex-col items-center justify-center text-amber-300 touch-none transition-transform ${
            isNitro ? 'bg-amber-500/45 scale-95 shadow-[0_0_16px_#ffaa00]' : 'bg-amber-950/50'
          }`}
        >
          <Zap className="w-4 h-4 sm:w-5 sm:h-5 mb-0.5" />
          <span className="text-[9px] font-bold font-orbitron">NITRO</span>
        </button>

        <button
          type="button"
          aria-label="Brake or Reverse"
          onPointerDown={handleBrakeStart}
          onPointerUp={handleBrakeEnd}
          onPointerCancel={handleBrakeEnd}
          onPointerLeave={handleBrakeEnd}
          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl glass-panel border border-red-500/50 flex flex-col items-center justify-center text-red-300 touch-none transition-transform ${
            isBrake ? 'bg-red-500/45 scale-95 shadow-[0_0_16px_#ff2244]' : 'bg-red-950/45'
          }`}
        >
          <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 mb-0.5" />
          <span className="text-[9px] font-bold font-orbitron">BRAKE</span>
        </button>

        <button
          type="button"
          aria-label="Accelerate"
          onPointerDown={handleGasStart}
          onPointerUp={handleGasEnd}
          onPointerCancel={handleGasEnd}
          onPointerLeave={handleGasEnd}
          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl glass-panel border border-emerald-400/60 flex flex-col items-center justify-center text-emerald-300 touch-none transition-transform ${
            isGas ? 'bg-emerald-500/45 scale-95 shadow-[0_0_16px_#00ffcc]' : 'bg-emerald-950/50'
          }`}
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 mb-0.5" />
          <span className="text-[9px] font-bold font-orbitron">GAS</span>
        </button>
      </div>
    </div>
  );
};
