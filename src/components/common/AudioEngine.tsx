'use client';

import React, { createContext, useContext } from 'react';

interface AudioContextType {
  isMuted: boolean;
  toggleMute: () => void;
  playClick: () => void;
  playHover: () => void;
  playGlass: () => void;
  playWarp: () => void;
  playPulse: () => void;
}

const noop = () => {};

const AudioContext = createContext<AudioContextType>({
  isMuted: true,
  toggleMute: noop,
  playClick: noop,
  playHover: noop,
  playGlass: noop,
  playWarp: noop,
  playPulse: noop,
});

export const useAudio = () => useContext(AudioContext);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <AudioContext.Provider
      value={{
        isMuted: true,
        toggleMute: noop,
        playClick: noop,
        playHover: noop,
        playGlass: noop,
        playWarp: noop,
        playPulse: noop,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const SoundToggle: React.FC<{ className?: string }> = () => null;
