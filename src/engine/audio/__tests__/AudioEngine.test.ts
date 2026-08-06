import { describe, it, expect, beforeEach } from 'vitest';
import { AudioEngine } from '../AudioEngine';

describe('AudioEngine', () => {
  let audioEngine: AudioEngine;

  beforeEach(() => {
    audioEngine = new AudioEngine();
  });

  it('initializes audio context on demand', () => {
    expect(() => audioEngine.init()).not.toThrow();
  });

  it('toggles mute state correctly', () => {
    expect(audioEngine.getMuted()).toBe(false);
    const muted = audioEngine.toggleMute();
    expect(muted).toBe(true);
    expect(audioEngine.getMuted()).toBe(true);
    const unmuted = audioEngine.toggleMute();
    expect(unmuted).toBe(false);
  });

  it('handles volume changes gracefully', () => {
    audioEngine.init();
    expect(() => audioEngine.setVolumes(0.5, 0.5, 0.5)).not.toThrow();
  });

  it('triggers sound effects without throwing errors', () => {
    audioEngine.init();
    expect(() => audioEngine.playNitroSound()).not.toThrow();
    expect(() => audioEngine.playCoinSound()).not.toThrow();
    expect(() => audioEngine.playCrashSound()).not.toThrow();
    expect(() => audioEngine.playAchievementSound()).not.toThrow();
  });

  it('starts and stops music synth timer cleanly', () => {
    audioEngine.init();
    expect(() => audioEngine.startMusic()).not.toThrow();
    expect(() => audioEngine.stopMusic()).not.toThrow();
  });
});
