import '@testing-library/jest-dom';

// Mock Web Audio API for unit tests in jsdom environment
if (typeof window !== 'undefined') {
  window.AudioContext = window.AudioContext || (class MockAudioContext {
    createOscillator() {
      return {
        type: 'sine',
        frequency: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {}, linearRampToValueAtTime: () => {} },
        connect: () => {},
        start: () => {},
        stop: () => {},
        disconnect: () => {},
      };
    }
    createGain() {
      return {
        gain: { value: 1, setValueAtTime: () => {}, linearRampToValueAtTime: () => {} },
        connect: () => {},
        disconnect: () => {},
      };
    }
    createBiquadFilter() {
      return {
        type: 'lowpass',
        frequency: { setValueAtTime: () => {}, linearRampToValueAtTime: () => {} },
        connect: () => {},
        disconnect: () => {},
      };
    }
    createBufferSource() {
      return {
        buffer: null,
        loop: false,
        connect: () => {},
        start: () => {},
        stop: () => {},
      };
    }
    createBuffer() {
      return {
        getChannelData: () => new Float32Array(1024),
      };
    }
    destination = {};
    currentTime = 0;
    state = 'running';
    resume = async () => {};
    suspend = async () => {};
  } as unknown as typeof AudioContext);
}
