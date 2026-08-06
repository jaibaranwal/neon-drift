import { ISaveStorageAdapter } from './ISaveSystem';

export class LocalStorageAdapter implements ISaveStorageAdapter {
  private prefix: string;

  constructor(prefix = 'neon_drift_') {
    this.prefix = prefix;
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      const fullKey = this.prefix + key;
      const raw = localStorage.getItem(fullKey);
      if (!raw) return null;
      return JSON.parse(raw) as T;
    } catch (e) {
      console.warn(`[LocalStorageAdapter] Failed to get key "${key}"`, e);
      return null;
    }
  }

  async set<T>(key: string, value: T): Promise<void> {
    try {
      const fullKey = this.prefix + key;
      localStorage.setItem(fullKey, JSON.stringify(value));
    } catch (e) {
      console.warn(`[LocalStorageAdapter] Failed to set key "${key}"`, e);
    }
  }

  async remove(key: string): Promise<void> {
    try {
      const fullKey = this.prefix + key;
      localStorage.removeItem(fullKey);
    } catch (e) {
      console.warn(`[LocalStorageAdapter] Failed to remove key "${key}"`, e);
    }
  }

  async clear(): Promise<void> {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(this.prefix)) {
          keysToRemove.push(k);
        }
      }
      keysToRemove.forEach((k) => localStorage.removeItem(k));
    } catch (e) {
      console.warn('[LocalStorageAdapter] Failed to clear items', e);
    }
  }
}
