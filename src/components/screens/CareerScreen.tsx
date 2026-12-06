import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Trophy, Play, CheckCircle, Lock, Award } from 'lucide-react';

export interface CareerCup {
  id: string;
  name: string;
  description: string;
  targetScore: number;
  rewardCoins: number;
  trackId: string;
}

export const CAREER_CUPS: CareerCup[] = [
  {
    id: 'cup_1',
    name: 'NEON INITIATION CUP',
    description: 'Beginner circuit on Neon City Highway. Reach 15,000 pts to qualify.',
    targetScore: 15000,
    rewardCoins: 200,
    trackId: 'neon_highway',
  },
  {
    id: 'cup_2',
    name: 'SYNTHWAVE CIRCUIT',
    description: 'High-velocity grid raceway. Reach 35,000 pts to claim the silver cup.',
    targetScore: 35000,
    rewardCoins: 350,
    trackId: 'cyber_grid',
  },
  {
    id: 'cup_3',
    name: 'OVERDRIVE GRAND PRIX',
    description: 'Coastal sunset boulevard with tight curves. Target score: 60,000 pts.',
    targetScore: 60000,
    rewardCoins: 500,
    trackId: 'outrun_sunset',
  },
  {
    id: 'cup_4',
    name: 'CYBER APEX CHAMPIONSHIP',
    description: 'Underground subterranean tunnel with heavy traffic. Target: 100,000 pts.',
    targetScore: 100000,
    rewardCoins: 800,
    trackId: 'techno_tunnel',
  },
  {
    id: 'cup_5',
    name: 'HYPERION LEGENDS CUP',
    description: 'The ultimate drifter championship. Score 150,000 pts for total glory.',
    targetScore: 150000,
    rewardCoins: 1200,
    trackId: 'neon_highway',
  },
];

export const CareerScreen: React.FC = () => {
  const { setScreen, setGameMode, selectTrack, progress } = useGameStore();

  const handleStartCup = (cup: CareerCup) => {
    selectTrack(cup.trackId);
    setGameMode('CAREER');
    setScreen('PLAYING');
  };

  const highestEndless = progress.highScores.ENDLESS || 0;

  return (
    <div className="w-screen h-screen bg-[#05050d] text-white flex flex-col items-center justify-start md:justify-center relative overflow-y-auto pt-20 pb-8 px-4 md:px-6">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-950/30 via-black to-black pointer-events-none" />

      <div className="z-10 w-full max-w-4xl glass-panel p-6 rounded-2xl neon-border-cyan bg-cyan-950/20 font-mono">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-extrabold font-orbitron neon-text-cyan tracking-wider flex items-center gap-2">
              <Trophy className="w-7 h-7 text-amber-400" /> CAREER GRAND PRIX
            </h2>
            <p className="text-xs text-cyan-300/70 uppercase">PROGRESSED TROPHY CHAMPIONSHIPS</p>
          </div>

          <div className="px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400" /> MAX SCORE: {highestEndless.toLocaleString()}
          </div>
        </div>

        {/* Cups List */}
        <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
          {CAREER_CUPS.map((cup, idx) => {
            const isUnlocked = idx === 0 || highestEndless >= CAREER_CUPS[idx - 1].targetScore;
            const isCompleted = highestEndless >= cup.targetScore;

            return (
              <div
                key={cup.id}
                className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
                  isCompleted
                    ? 'border-amber-500/50 bg-amber-500/10 text-amber-200'
                    : isUnlocked
                    ? 'border-cyan-500/40 bg-cyan-950/30 text-white'
                    : 'border-gray-800 bg-gray-900/40 text-gray-500 opacity-60'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl border ${isCompleted ? 'bg-amber-500/20 border-amber-500/40 text-amber-400' : 'bg-cyan-950/40 border-cyan-500/30 text-cyan-400'}`}>
                    {isCompleted ? <CheckCircle className="w-6 h-6" /> : isUnlocked ? <Trophy className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
                  </div>

                  <div>
                    <h4 className="font-bold font-orbitron text-base text-white">{cup.name}</h4>
                    <p className="text-xs text-gray-300">{cup.description}</p>
                    <span className="text-[10px] text-amber-400 mt-1 block">REWARD: +{cup.rewardCoins} COINS</span>
                  </div>
                </div>

                <div>
                  {isUnlocked ? (
                    <button
                      onClick={() => handleStartCup(cup)}
                      className="px-5 py-2.5 rounded-xl bg-cyan-400 text-black font-orbitron font-bold text-xs hover:bg-cyan-300 transition-all flex items-center gap-1.5 shadow-[0_0_15px_#00f3ff]"
                    >
                      <Play className="w-4 h-4 fill-current" /> ENTER CUP
                    </button>
                  ) : (
                    <span className="text-xs text-gray-500 font-bold font-orbitron">LOCKED</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
