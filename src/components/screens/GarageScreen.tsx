import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { VEHICLES } from '../../data/gameData';
import { ThreeRenderer } from '../../engine/render/ThreeRenderer';
import { Lock, Check, Zap, Gauge, Disc, Shield } from 'lucide-react';

export const GarageScreen: React.FC = () => {
  const { progress, selectedVehicleId, selectVehicle, buyVehicle } = useGameStore();
  const [activeCarId, setActiveCarId] = React.useState(selectedVehicleId);
  const canvasRef = React.useRef<HTMLDivElement>(null);
  const rendererRef = React.useRef<ThreeRenderer | null>(null);
  const animFrameRef = React.useRef<number | null>(null);

  const activeCar = VEHICLES.find((v) => v.id === activeCarId) || VEHICLES[0];
  const isUnlocked = progress.unlockedVehicles.includes(activeCar.id);
  const isEquipped = selectedVehicleId === activeCar.id;

  // Render loop state
  const rotAngleRef = React.useRef(0);

  React.useEffect(() => {
    if (canvasRef.current && !rendererRef.current) {
      const renderer = new ThreeRenderer();
      renderer.init(canvasRef.current);
      renderer.setVehicle(activeCar);
      rendererRef.current = renderer;

      // Start 3D Car Orbit Render Loop
      const renderLoop = () => {
        if (rendererRef.current) {
          rotAngleRef.current += 0.015;
          rendererRef.current.update(
            {
              sequence: 0,
              timestamp: performance.now(),
              position: { x: 0, y: 0, z: 0 },
              velocity: { x: 0, y: 0, z: 0 },
              rotationY: rotAngleRef.current,
              driftAngle: 0,
              speed: 0,
              isDrifting: false,
              nitroGauge: 100,
              score: 0,
              multiplier: 1,
              nearMissCount: 0,
            },
            0.016
          );
        }
        animFrameRef.current = requestAnimationFrame(renderLoop);
      };

      renderLoop();
    }

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      if (rendererRef.current) {
        rendererRef.current.destroy();
        rendererRef.current = null;
      }
    };
  }, []);

  React.useEffect(() => {
    if (rendererRef.current) {
      rendererRef.current.setVehicle(activeCar);
    }
  }, [activeCar]);

  const handleAction = async () => {
    if (!isUnlocked) {
      await buyVehicle(activeCar.id);
    } else {
      selectVehicle(activeCar.id);
    }
  };

  return (
    <div className="w-screen h-screen bg-[#05050d] text-white flex flex-col md:flex-row items-center justify-start md:justify-between relative overflow-y-auto pt-20 pb-6 px-4 md:px-6 gap-4">
      {/* 3D WebGL Car Preview Canvas (Left / Center) */}
      <div className="w-full md:w-3/5 h-56 sm:h-64 md:h-full shrink-0 relative rounded-2xl overflow-hidden glass-panel border border-cyan-500/30">
        <div ref={canvasRef} className="w-full h-full" />
        <div className="absolute top-4 left-4 font-orbitron text-xl font-bold text-cyan-400 tracking-wider">
          {activeCar.name}
        </div>
      </div>

      {/* Vehicle Selector & Stats Panel (Right) */}
      <div className="w-full md:w-2/5 h-full flex flex-col justify-between gap-4 p-4 glass-panel rounded-2xl border border-purple-500/30 ml-0 md:ml-4">
        {/* Vehicle Thumbnail Selector */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-purple-400 font-mono mb-3">SELECT VEHICLE</h3>
          <div className="grid grid-cols-5 gap-2">
            {VEHICLES.map((v) => {
              const unlocked = progress.unlockedVehicles.includes(v.id);
              const selected = v.id === activeCarId;

              return (
                <button
                  key={v.id}
                  onClick={() => setActiveCarId(v.id)}
                  className={`p-2 rounded-xl border flex flex-col items-center justify-center transition-all ${
                    selected
                      ? 'border-cyan-400 bg-cyan-500/20 shadow-[0_0_15px_#00f3ff]'
                      : unlocked
                      ? 'border-purple-500/40 bg-purple-950/20 hover:border-purple-400'
                      : 'border-gray-800 bg-gray-900/40 opacity-60'
                  }`}
                >
                  <span className="text-[10px] font-bold font-orbitron truncate w-full text-center">{v.name.split(' ')[0]}</span>
                  {!unlocked && <Lock className="w-3 h-3 text-amber-400 mt-1" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Vehicle Stats Meters */}
        <div className="space-y-3 font-mono text-sm">
          <p className="text-xs text-gray-400 italic mb-2">{activeCar.description}</p>

          <div>
            <div className="flex justify-between text-xs text-cyan-300 mb-1">
              <span className="flex items-center gap-1.5"><Gauge className="w-3.5 h-3.5" /> TOP SPEED</span>
              <span>{activeCar.stats.topSpeed * 4} km/h</span>
            </div>
            <div className="h-2 bg-gray-900 rounded-full overflow-hidden border border-cyan-500/30">
              <div className="h-full bg-cyan-400" style={{ width: `${(activeCar.stats.topSpeed / 65) * 100}%` }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-purple-300 mb-1">
              <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> ACCELERATION</span>
              <span>{activeCar.stats.acceleration} m/s²</span>
            </div>
            <div className="h-2 bg-gray-900 rounded-full overflow-hidden border border-purple-500/30">
              <div className="h-full bg-purple-400" style={{ width: `${(activeCar.stats.acceleration / 30) * 100}%` }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-pink-300 mb-1">
              <span className="flex items-center gap-1.5"><Disc className="w-3.5 h-3.5" /> DRIFT FACTOR</span>
              <span>{activeCar.stats.driftFactor}x</span>
            </div>
            <div className="h-2 bg-gray-900 rounded-full overflow-hidden border border-pink-500/30">
              <div className="h-full bg-pink-400" style={{ width: `${(activeCar.stats.driftFactor / 2.0) * 100}%` }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-amber-300 mb-1">
              <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" /> BOOST POWER</span>
              <span>{activeCar.stats.boostPower}x</span>
            </div>
            <div className="h-2 bg-gray-900 rounded-full overflow-hidden border border-amber-500/30">
              <div className="h-full bg-amber-400" style={{ width: `${(activeCar.stats.boostPower / 2.0) * 100}%` }} />
            </div>
          </div>
        </div>

        {/* Purchase / Equip Action Button */}
        <button
          onClick={handleAction}
          disabled={isEquipped || (!isUnlocked && progress.coins < activeCar.price)}
          className={`w-full py-4 rounded-xl font-orbitron font-bold tracking-wider text-center transition-all ${
            isEquipped
              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 cursor-default'
              : isUnlocked
              ? 'bg-cyan-400 text-black hover:bg-cyan-300 shadow-[0_0_20px_#00f3ff]'
              : progress.coins >= activeCar.price
              ? 'bg-amber-400 text-black hover:bg-amber-300 shadow-[0_0_20px_#ffaa00]'
              : 'bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed'
          }`}
        >
          {isEquipped ? (
            <span className="flex items-center justify-center gap-2"><Check className="w-5 h-5" /> EQUIPPED</span>
          ) : isUnlocked ? (
            'EQUIP VEHICLE'
          ) : (
            `UNLOCK VEHICLE (${activeCar.price} COINS)`
          )}
        </button>
      </div>
    </div>
  );
};
