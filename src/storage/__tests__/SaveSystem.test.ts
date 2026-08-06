import { describe, it, expect, beforeEach } from 'vitest';
import { SaveSystem, DEFAULT_PLAYER_PROGRESS } from '../SaveSystem';
import { ISaveStorageAdapter } from '../ISaveSystem';

class MemoryStorageAdapter implements ISaveStorageAdapter {
  private store = new Map<string, string>();

  async get<T>(key: string): Promise<T | null> {
    const data = this.store.get(key);
    return data ? JSON.parse(data) : null;
  }

  async set<T>(key: string, value: T): Promise<void> {
    this.store.set(key, JSON.stringify(value));
  }

  async remove(key: string): Promise<void> {
    this.store.delete(key);
  }

  async clear(): Promise<void> {
    this.store.clear();
  }
}

describe('SaveSystem', () => {
  let memoryAdapter: MemoryStorageAdapter;
  let saveSystem: SaveSystem;

  beforeEach(() => {
    memoryAdapter = new MemoryStorageAdapter();
    saveSystem = new SaveSystem(memoryAdapter);
  });

  it('returns default progress when no save exists', async () => {
    const progress = await saveSystem.loadProgress();
    expect(progress.coins).toBe(DEFAULT_PLAYER_PROGRESS.coins);
    expect(progress.selectedVehicleId).toBe('cyber_rider');
  });

  it('saves and loads player progress accurately', async () => {
    const customProgress = {
      ...DEFAULT_PLAYER_PROGRESS,
      coins: 2500,
      unlockedVehicles: ['cyber_rider', 'synth_blade'],
      selectedVehicleId: 'synth_blade',
    };

    await saveSystem.saveProgress(customProgress);
    const loaded = await saveSystem.loadProgress();

    expect(loaded.coins).toBe(2500);
    expect(loaded.selectedVehicleId).toBe('synth_blade');
    expect(loaded.unlockedVehicles).toContain('synth_blade');
  });

  it('resets progress cleanly', async () => {
    await saveSystem.saveProgress({
      ...DEFAULT_PLAYER_PROGRESS,
      coins: 9999,
    });
    await saveSystem.resetProgress();
    const loaded = await saveSystem.loadProgress();
    expect(loaded.coins).toBe(DEFAULT_PLAYER_PROGRESS.coins);
  });
});
