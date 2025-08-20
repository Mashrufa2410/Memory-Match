import { useCallback } from 'react';

export const useSoundEffects = () => {
  // Create audio context for better browser compatibility
  const createBeep = useCallback((frequency: number, duration: number, volume: number = 0.3) => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(volume, audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
      // Fallback for browsers that don't support Web Audio API
      console.log('Audio not supported');
    }
  }, []);

  const playCardFlip = useCallback(() => {
    createBeep(800, 0.1, 0.2);
  }, [createBeep]);

  const playMatch = useCallback(() => {
    // Happy ascending notes
    createBeep(523, 0.15, 0.3); // C
    setTimeout(() => createBeep(659, 0.15, 0.3), 100); // E
    setTimeout(() => createBeep(784, 0.2, 0.3), 200); // G
  }, [createBeep]);

  const playNoMatch = useCallback(() => {
    // Gentle descending notes
    createBeep(400, 0.15, 0.2);
    setTimeout(() => createBeep(350, 0.15, 0.2), 150);
  }, [createBeep]);

  const playGameComplete = useCallback(() => {
    // Victory fanfare
    const notes = [523, 659, 784, 1047]; // C, E, G, C
    notes.forEach((note, index) => {
      setTimeout(() => createBeep(note, 0.3, 0.3), index * 150);
    });
  }, [createBeep]);

  const playButtonClick = useCallback(() => {
    createBeep(600, 0.08, 0.2);
  }, [createBeep]);

  return {
    playCardFlip,
    playMatch,
    playNoMatch,
    playGameComplete,
    playButtonClick
  };
};