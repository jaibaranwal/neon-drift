import { describe, it, expect, beforeEach } from 'vitest';
import { useGameStore } from '../useGameStore';
import { VEHICLES } from '../../data/gameData';

describe('useGameStore', () => {
  beforeEach(() => {
    useGameStore.setState({
      currentScreen: 'MENU',
      gameMode: 'ENDLESS',
      selectedVehicleId: 'cyber_rider',
      progress: {
        coins: 500,
        unlockedVehicles: ['cyber_rider'],
        selectedVehicleId: 'cyber_rider',
        unlockedTracks: ['neon_highway'],
        selectedTrackId: 'neon_highway',
        highScores: { ENDLESS: 0, TIME_TRIAL: 0, DAILY_CHALLENGE: 0 },
        achievements: {},
        dailyChallenge: { lastCompletedDate: '', highScore: 0 },
        settings: {
          masterVolume: 0.8,
          sfxVolume: 0.8,
          musicVolume: 0.7,
          graphicsQuality: 'high',
          bloomEnabled: true,
          particlesEnabled: true,
          motionBlurEnabled: true,
          screenShakeEnabled: true,
          touchControlsEnabled: false,
        },
      },
      leaderboard: [],
      recentAchievement: null,
      liveScore: 0,
      liveMultiplier: 1,
      liveSpeedKmh: 0,
      liveNitro: 100,
      liveCoins: 0,
      lastRunSummary: null,
    });
  });

  it('allows purchasing unlocked vehicles when sufficient coins exist', async () => {
    const targetCar = VEHICLES.find((v) => v.price > 0 && v.price <= 500);
    expect(targetCar).toBeDefined();

    if (targetCar) {
      const success = await useGameStore.getState().buyVehicle(targetCar.id);
      expect(success).toBe(true);
      expect(useGameStore.getState().progress.unlockedVehicles).toContain(targetCar.id);
      expect(useGameStore.getState().selectedVehicleId).toBe(targetCar.id);
    }
  });

  it('updates high scores and adds leaderboard entries on run finish', async () => {
    await useGameStore.getState().finishRun(50000, 25, 8);
    const state = useGameStore.getState();

    expect(state.progress.highScores.ENDLESS).toBe(50000);
    expect(state.progress.coins).toBe(525);
    expect(state.lastRunSummary?.score).toBe(50000);
    expect(state.lastRunSummary?.isNewHighScore).toBe(true);
    expect(state.leaderboard.length).toBeGreaterThan(0);
  });

  it('resets live telemetry cleanly for a new run', () => {
    useGameStore.getState().updateLiveTelemetry(4200, 4, 150, 60, 820);
    useGameStore.getState().addRunCoins(7);

    useGameStore.getState().resetRunTelemetry();
    const state = useGameStore.getState();

    expect(state.liveScore).toBe(0);
    expect(state.liveMultiplier).toBe(1);
    expect(state.liveSpeedKmh).toBe(0);
    expect(state.liveNitro).toBe(100);
    expect(state.liveCoins).toBe(0);
    expect(state.liveDistance).toBe(0);
  });
});
