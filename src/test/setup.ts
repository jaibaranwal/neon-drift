import '@testing-library/jest-dom';

// Mock Web Audio API for unit tests in jsdom environment
if (typeof window !== 'undefined') {
  const createParamMock = (initial = 0) => ({
    value: initial,
    setValueAtTime: () => {},
    exponentialRampToValueAtTime: () => {},
    linearRampToValueAtTime: () => {},
  });

  window.AudioContext = window.AudioContext || (class MockAudioContext {
    createOscillator() {
      return {
        type: 'sine',
        frequency: createParamMock(440),
        connect: () => {},
        start: () => {},
        stop: () => {},
        disconnect: () => {},
      };
    }
    createGain() {
      return {
        gain: createParamMock(1),
        connect: () => {},
        disconnect: () => {},
      };
    }
    createBiquadFilter() {
      return {
        type: 'lowpass',
        frequency: createParamMock(1000),
        Q: createParamMock(1),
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
    sampleRate = 44100;
    state = 'running';
    resume = async () => {};
    suspend = async () => {};
  } as unknown as typeof AudioContext);
}
