import { create } from 'zustand';
import { GameMode, GameState } from '../types/game';
import { PlayerProgressData } from '../storage/ISaveSystem';
import { saveSystem, DEFAULT_PLAYER_PROGRESS } from '../storage/SaveSystem';
import { VEHICLES, ACHIEVEMENTS } from '../data/gameData';

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  mode: GameMode;
  vehicleId: string;
  maxCombo: number;
  date: string;
}

interface GameStoreState {
  // Screen & Mode state
  currentScreen: GameState;
  gameMode: GameMode;
  selectedVehicleId: string;
  selectedTrackId: string;

  // Player Progression
  progress: PlayerProgressData;
  leaderboard: LeaderboardEntry[];
  recentAchievement: string | null;

  // Gameplay Run Live Telemetry
  liveScore: number;
  liveMultiplier: number;
  liveSpeedKmh: number;
  liveNitro: number;
  liveCoins: number;
  lastRunSummary: {
    score: number;
    coins: number;
    maxCombo: number;
    isNewHighScore: boolean;
  } | null;

  // Actions
  setScreen: (screen: GameState) => void;
  setGameMode: (mode: GameMode) => void;
  selectVehicle: (id: string) => void;
  selectTrack: (id: string) => void;
  buyVehicle: (id: string) => Promise<boolean>;
  updateSettings: (settings: Partial<PlayerProgressData['settings']>) => void;

  // Gameplay Flow Actions
  initSaveData: () => Promise<void>;
  updateLiveTelemetry: (score: number, multiplier: number, speedKmh: number, nitro: number) => void;
  addRunCoins: (amount: number) => void;
  finishRun: (finalScore: number, coinsEarned: number, maxCombo: number) => Promise<void>;
  triggerAchievement: (achievementId: string) => void;
  dismissAchievementPopup: () => void;
  resetAllProgress: () => Promise<void>;
}

export const useGameStore = create<GameStoreState>((set, get) => ({
  currentScreen: 'LOADING',
  gameMode: 'ENDLESS',
  selectedVehicleId: 'cyber_rider',
  selectedTrackId: 'neon_highway',

  progress: DEFAULT_PLAYER_PROGRESS,
  leaderboard: [
    { id: '1', playerName: 'CYBER_VIPER', score: 125000, mode: 'ENDLESS', vehicleId: 'hyperion_gt', maxCombo: 10, date: '2026-08-05' },
    { id: '2', playerName: 'SYNTH_GHOST', score: 84000, mode: 'ENDLESS', vehicleId: 'synth_blade', maxCombo: 8, date: '2026-08-04' },
    { id: '3', playerName: 'NEON_DRIFTER', score: 45000, mode: 'ENDLESS', vehicleId: 'cyber_rider', maxCombo: 6, date: '2026-08-03' },
  ],
  recentAchievement: null,

  liveScore: 0,
  liveMultiplier: 1,
  liveSpeedKmh: 0,
  liveNitro: 100,
  liveCoins: 0,
  lastRunSummary: null,

  setScreen: (screen) => set({ currentScreen: screen }),
  setGameMode: (mode) => set({ gameMode: mode }),
  selectVehicle: (id) => {
    set({ selectedVehicleId: id });
    const p = get().progress;
    saveSystem.saveProgress({ ...p, selectedVehicleId: id });
  },
  selectTrack: (id) => {
    set({ selectedTrackId: id });
    const p = get().progress;
    saveSystem.saveProgress({ ...p, selectedTrackId: id });
  },

  initSaveData: async () => {
    const p = await saveSystem.loadProgress();
    set({
      progress: p,
      selectedVehicleId: p.selectedVehicleId,
      selectedTrackId: p.selectedTrackId,
      currentScreen: 'MENU',
    });
  },

  buyVehicle: async (id) => {
    const { progress } = get();
    const veh = VEHICLES.find((v) => v.id === id);
    if (!veh) return false;

    if (progress.coins >= veh.price && !progress.unlockedVehicles.includes(id)) {
      const newUnlocked = [...progress.unlockedVehicles, id];
      const newProgress: PlayerProgressData = {
        ...progress,
        coins: progress.coins - veh.price,
        unlockedVehicles: newUnlocked,
        selectedVehicleId: id,
      };

      set({ progress: newProgress, selectedVehicleId: id });
      await saveSystem.saveProgress(newProgress);

      // Check Cyber Garage achievement
      if (newUnlocked.length >= VEHICLES.length) {
        get().triggerAchievement('cyber_garage');
      }

      return true;
    }
    return false;
  },

  updateSettings: (newSettings) => {
    const p = get().progress;
    const updated: PlayerProgressData = {
      ...p,
      settings: { ...p.settings, ...newSettings },
    };
    set({ progress: updated });
    saveSystem.saveProgress(updated);
  },

  updateLiveTelemetry: (score, multiplier, speedKmh, nitro) => {
    set({ liveScore: score, liveMultiplier: multiplier, liveSpeedKmh: speedKmh, liveNitro: nitro });

    // Check drift achievements live
    if (score >= 1000) {
      get().triggerAchievement('first_drift');
    }
    if (multiplier >= 10) {
      get().triggerAchievement('drift_legend');
    }
  },

  addRunCoins: (amount) => {
    set((state) => ({ liveCoins: state.liveCoins + amount }));
  },

  finishRun: async (finalScore, coinsEarned, maxCombo) => {
    const { progress, gameMode, selectedVehicleId, leaderboard } = get();
    const currentHigh = progress.highScores[gameMode] || 0;
    const isNewHighScore = finalScore > currentHigh;

    const newHighScores = {
      ...progress.highScores,
      [gameMode]: Math.max(currentHigh, finalScore),
    };

    const newTotalCoins = progress.coins + coinsEarned;
    const newProgress: PlayerProgressData = {
      ...progress,
      coins: newTotalCoins,
      highScores: newHighScores,
    };

    if (gameMode === 'DAILY_CHALLENGE') {
      const today = new Date().toISOString().split('T')[0];
      newProgress.dailyChallenge = {
        lastCompletedDate: today,
        highScore: Math.max(progress.dailyChallenge.highScore, finalScore),
      };
      get().triggerAchievement('daily_champion');
    }

    if (newTotalCoins >= 100) {
      get().triggerAchievement('coin_collector');
    }

    // Add to leaderboard
    const newEntry: LeaderboardEntry = {
      id: Date.now().toString(),
      playerName: 'PLAYER_1',
      score: finalScore,
      mode: gameMode,
      vehicleId: selectedVehicleId,
      maxCombo,
      date: new Date().toISOString().split('T')[0],
    };

    const updatedLeaderboard = [...leaderboard, newEntry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    set({
      progress: newProgress,
      leaderboard: updatedLeaderboard,
      lastRunSummary: {
        score: finalScore,
        coins: coinsEarned,
        maxCombo,
        isNewHighScore,
      },
      currentScreen: 'GAME_OVER',
    });

    await saveSystem.saveProgress(newProgress);
  },

  triggerAchievement: (achievementId: string) => {
    const { progress } = get();
    if (!progress.achievements[achievementId]?.unlocked) {
      const achDef = ACHIEVEMENTS.find((a) => a.id === achievementId);
      const bonusCoins = achDef ? achDef.rewardCoins : 50;

      const updatedProgress: PlayerProgressData = {
        ...progress,
        coins: progress.coins + bonusCoins,
        achievements: {
          ...progress.achievements,
          [achievementId]: { unlocked: true, unlockedAt: new Date().toISOString() },
        },
      };

      set({ progress: updatedProgress, recentAchievement: achDef ? achDef.title : achievementId });
      saveSystem.saveProgress(updatedProgress);
    }
  },

  dismissAchievementPopup: () => set({ recentAchievement: null }),

  resetAllProgress: async () => {
    await saveSystem.resetProgress();
    set({
      progress: DEFAULT_PLAYER_PROGRESS,
      selectedVehicleId: 'cyber_rider',
      selectedTrackId: 'neon_highway',
    });
  },
}));
