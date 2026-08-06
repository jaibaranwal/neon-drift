import { VehicleConfig, TrackConfig } from '../types/game';

export const VEHICLES: VehicleConfig[] = [
  {
    id: 'cyber_rider',
    name: 'CYBER RIDER',
    description: 'Balanced cyberpunk starter vehicle with steady handling.',
    price: 0,
    stats: {
      topSpeed: 45,
      acceleration: 20,
      handling: 1.5,
      driftFactor: 1.2,
      boostPower: 1.2,
    },
    visuals: {
      bodyColor: '#00f3ff',
      glowColor: '#00f3ff',
      wheelColor: '#ffffff',
    },
  },
  {
    id: 'synth_blade',
    name: 'SYNTH BLADE',
    description: 'Lightweight agility racer engineered for long continuous drifts.',
    price: 150,
    stats: {
      topSpeed: 48,
      acceleration: 24,
      handling: 1.8,
      driftFactor: 1.6,
      boostPower: 1.3,
    },
    visuals: {
      bodyColor: '#ff007f',
      glowColor: '#ff007f',
      wheelColor: '#ff007f',
    },
  },
  {
    id: 'apex_vector',
    name: 'APEX VECTOR',
    description: 'Aerodynamic wedge design built for extreme top speeds.',
    price: 350,
    stats: {
      topSpeed: 56,
      acceleration: 22,
      handling: 1.3,
      driftFactor: 1.1,
      boostPower: 1.5,
    },
    visuals: {
      bodyColor: '#9d4edd',
      glowColor: '#9d4edd',
      wheelColor: '#00f3ff',
    },
  },
  {
    id: 'quantum_phantom',
    name: 'QUANTUM PHANTOM',
    description: 'Futuristic phantom car with magnetic precision steering.',
    price: 600,
    stats: {
      topSpeed: 52,
      acceleration: 26,
      handling: 2.1,
      driftFactor: 1.4,
      boostPower: 1.4,
    },
    visuals: {
      bodyColor: '#00ffcc',
      glowColor: '#00ffcc',
      wheelColor: '#9d4edd',
    },
  },
  {
    id: 'hyperion_gt',
    name: 'HYPERION GT',
    description: 'Flagship supercar equipped with hyper-thruster nitro boost.',
    price: 1000,
    stats: {
      topSpeed: 62,
      acceleration: 28,
      handling: 1.9,
      driftFactor: 1.5,
      boostPower: 1.8,
    },
    visuals: {
      bodyColor: '#ffaa00',
      glowColor: '#ffaa00',
      wheelColor: '#ffffff',
    },
  },
];

export const TRACKS: TrackConfig[] = [
  {
    id: 'neon_highway',
    name: 'NEON CITY HIGHWAY',
    description: 'Classic cyberpunk metropolis highway lined with glowing neon arches.',
    difficulty: 'EASY',
    roadWidth: 14,
    environment: {
      fogColor: '#050512',
      skyColor: '#0c0721',
      gridColor: '#00f3ff',
      sunColor: '#ff007f',
      buildingColors: ['#00f3ff', '#9d4edd'],
    },
  },
  {
    id: 'cyber_grid',
    name: 'CYBER GRID APEX',
    description: 'High-speed synthetic virtual matrix with shifting laser light barriers.',
    difficulty: 'MEDIUM',
    roadWidth: 13,
    environment: {
      fogColor: '#0a001a',
      skyColor: '#12002b',
      gridColor: '#ff007f',
      sunColor: '#00f3ff',
      buildingColors: ['#ff007f', '#00f3ff'],
    },
  },
  {
    id: 'outrun_sunset',
    name: 'OUTRUN SUNSET DRIVE',
    description: 'Vibrant synthwave coastal boulevard with glowing retro sun horizon.',
    difficulty: 'HARD',
    roadWidth: 12,
    environment: {
      fogColor: '#1a051d',
      skyColor: '#2b0731',
      gridColor: '#ffaa00',
      sunColor: '#ffaa00',
      buildingColors: ['#ffaa00', '#ff007f'],
    },
  },
  {
    id: 'techno_tunnel',
    name: 'DARK TECHNO TUNNEL',
    description: 'Underground subterranean raceway with dense dynamic traffic.',
    difficulty: 'EXPERT',
    roadWidth: 11,
    environment: {
      fogColor: '#030308',
      skyColor: '#050510',
      gridColor: '#00ffcc',
      sunColor: '#9d4edd',
      buildingColors: ['#00ffcc', '#9d4edd'],
    },
  },
];

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  rewardCoins: number;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_drift',
    title: 'FIRST DRIFT',
    description: 'Score over 1,000 drift points in a single run.',
    rewardCoins: 50,
  },
  {
    id: 'drift_legend',
    title: 'DRIFT LEGEND',
    description: 'Reach a 10x drift combo multiplier.',
    rewardCoins: 150,
  },
  {
    id: 'coin_collector',
    title: 'COIN COLLECTOR',
    description: 'Gather 100 coins in total.',
    rewardCoins: 100,
  },
  {
    id: 'cyber_garage',
    title: 'CYBER GARAGE',
    description: 'Unlock all 5 futuristic vehicles.',
    rewardCoins: 300,
  },
  {
    id: 'daily_champion',
    title: 'DAILY CHAMPION',
    description: 'Complete a Daily Challenge mode run.',
    rewardCoins: 200,
  },
];
