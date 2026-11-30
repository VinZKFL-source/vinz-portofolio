"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { soundEngine } from "@/lib/sound";

interface SoundContextValue {
  soundEnabled: boolean;
  toggleSound: () => void;
  setSoundEnabled: (value: boolean) => void;
  playClick: () => void;
  playTelemetryBeep: (pitch?: number) => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabledState] = useState(false);

  const setSoundEnabled = useCallback((value: boolean) => {
    if (value) {
      soundEngine.unlock();
      soundEngine.playTelemetryBeep(true, 1040);
    } else {
      soundEngine.stopAllFilmAudio();
    }
    setSoundEnabledState(value);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabledState((prev) => {
      const next = !prev;
      if (next) {
        soundEngine.unlock();
        soundEngine.playTelemetryBeep(true, 1040);
      } else {
        soundEngine.stopAllFilmAudio();
      }
      return next;
    });
  }, []);

  const playClick = useCallback(() => {
    soundEngine.playClick(soundEnabled);
  }, [soundEnabled]);

  const playTelemetryBeep = useCallback(
    (pitch?: number) => {
      soundEngine.playTelemetryBeep(soundEnabled, pitch);
    },
    [soundEnabled],
  );

  return (
    <SoundContext.Provider
      value={{
        soundEnabled,
        toggleSound,
        setSoundEnabled,
        playClick,
        playTelemetryBeep,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSound(): SoundContextValue {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    throw new Error("useSound must be used inside SoundProvider");
  }
  return ctx;
}
