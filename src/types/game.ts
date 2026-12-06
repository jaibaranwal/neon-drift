export type GameState =
  | 'LOADING'
  | 'MENU'
  | 'GARAGE'
  | 'MAP_SELECT'
  | 'PLAYING'
  | 'PAUSED'
  | 'GAME_OVER'
  | 'LEADERBOARD'
  | 'ACHIEVEMENTS'
  | 'DAILY_CHALLENGE'
  | 'CAREER'
  | 'SETTINGS';

export type GameMode = 'ENDLESS' | 'TIME_TRIAL' | 'DAILY_CHALLENGE' | 'CAREER';

export interface VehicleConfig {
  id: string;
  name: string;
  description: string;
  price: number;
  stats: {
    topSpeed: number; // Max forward velocity (m/s)
    acceleration: number; // Forward acceleration force
    handling: number; // Steering responsiveness
    driftFactor: number; // Ease of breaking traction & maintaining drift angle
    boostPower: number; // Nitro boost multiplier
  };
  visuals: {
    bodyColor: string;
    glowColor: string;
    wheelColor: string;
  };
}

export interface TrackConfig {
  id: string;
  name: string;
  description: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD' | 'EXPERT';
  roadWidth: number;
  environment: {
    fogColor: string;
    skyColor: string;
    gridColor: string;
    sunColor: string;
    buildingColors: string[];
  };
}

// Multiplayer & Network Abstraction Interfaces
export interface InputFrame {
  sequence: number;
  timestamp: number;
  steering: number; // -1 (left) to 1 (right)
  throttle: number; // 0 to 1
  brake: number; // 0 to 1
  handbrake: boolean;
  nitro: boolean;
}

export interface TransformSnapshot {
  sequence: number;
  timestamp: number;
  position: { x: number; y: number; z: number };
  velocity: { x: number; y: number; z: number };
  rotationY: number;
  driftAngle: number;
  speed: number;
  isDrifting: boolean;
  nitroGauge: number;
  score: number;
  multiplier: number;
  nearMissCount: number;
  distance?: number;
}

export interface INetworkAdapter {
  connect(roomUrl: string): Promise<boolean>;
  sendInput(frame: InputFrame): void;
  onSnapshot(callback: (snapshot: TransformSnapshot) => void): void;
  disconnect(): void;
}
