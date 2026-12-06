import { ISaveStorageAdapter, PlayerProgressData } from './ISaveSystem';
import { LocalStorageAdapter } from './LocalStorageAdapter';

export const DEFAULT_PLAYER_PROGRESS: PlayerProgressData = {
  coins: 500,
  unlockedVehicles: ['cyber_rider'],
  selectedVehicleId: 'cyber_rider',
  unlockedTracks: ['neon_highway'],
  selectedTrackId: 'neon_highway',
  highScores: {
    ENDLESS: 0,
    TIME_TRIAL: 0,
    DAILY_CHALLENGE: 0,
  },
  achievements: {},
  dailyChallenge: {
    lastCompletedDate: '',
    highScore: 0,
  },
  settings: {
    masterVolume: 0.8,
    sfxVolume: 0.8,
    musicVolume: 0.7,
    graphicsQuality: 'high',
    bloomEnabled: true,
    particlesEnabled: true,
    motionBlurEnabled: true,
    screenShakeEnabled: true,
    touchControlsEnabled:
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 768),
  },
};

export class SaveSystem {
  private adapter: ISaveStorageAdapter;
  private static STORAGE_KEY = 'player_progress';

  constructor(adapter: ISaveStorageAdapter = new LocalStorageAdapter()) {
    this.adapter = adapter;
  }

  async loadProgress(): Promise<PlayerProgressData> {
    const data = await this.adapter.get<PlayerProgressData>(SaveSystem.STORAGE_KEY);
    if (!data) return DEFAULT_PLAYER_PROGRESS;
    
    // Deep merge defaults to preserve new keys added in future updates
    return {
      ...DEFAULT_PLAYER_PROGRESS,
      ...data,
      highScores: {
        ...DEFAULT_PLAYER_PROGRESS.highScores,
        ...data.highScores,
      },
      settings: {
        ...DEFAULT_PLAYER_PROGRESS.settings,
        ...data.settings,
      },
      dailyChallenge: {
        ...DEFAULT_PLAYER_PROGRESS.dailyChallenge,
        ...data.dailyChallenge,
      },
    };
  }

  async saveProgress(data: PlayerProgressData): Promise<void> {
    await this.adapter.set(SaveSystem.STORAGE_KEY, data);
  }

  async resetProgress(): Promise<void> {
    await this.adapter.remove(SaveSystem.STORAGE_KEY);
  }
}

export const saveSystem = new SaveSystem();
