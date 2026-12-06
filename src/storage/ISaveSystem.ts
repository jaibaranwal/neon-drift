export interface ISaveStorageAdapter {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
  clear(): Promise<void>;
}

export interface SavedLeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  mode: 'ENDLESS' | 'TIME_TRIAL' | 'DAILY_CHALLENGE' | 'CAREER';
  vehicleId: string;
  maxCombo: number;
  date: string;
}

export interface PlayerProgressData {
  coins: number;
  unlockedVehicles: string[];
  selectedVehicleId: string;
  unlockedTracks: string[];
  selectedTrackId: string;
  highScores: Record<string, number>; // mode -> max score
  leaderboard?: SavedLeaderboardEntry[];
  achievements: Record<string, { unlocked: boolean; unlockedAt?: string }>;
  dailyChallenge: {
    lastCompletedDate: string;
    highScore: number;
  };
  settings: {
    masterVolume: number;
    sfxVolume: number;
    musicVolume: number;
    graphicsQuality: 'low' | 'medium' | 'high';
    bloomEnabled: boolean;
    particlesEnabled: boolean;
    motionBlurEnabled: boolean;
    screenShakeEnabled: boolean;
    touchControlsEnabled: boolean;
  };
}
