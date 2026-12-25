"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import { useSound } from "@/components/SoundProvider";
import { soundEngine } from "@/lib/sound";

interface FilmManifestoModalProps {
  open: boolean;
  onClose: () => void;
}

const TOTAL_DURATION_MS = 22000;

interface SceneMeta {
  index: number;
  code: string;
  label: string;
  startMs: number;
  endMs: number;
  dark: boolean;
}

const SCENES: SceneMeta[] = [
  { index: 1, code: "01 / 07", label: "INIT", startMs: 0, endMs: 3000, dark: false },
  { index: 2, code: "02 / 07", label: "IDENTITY", startMs: 3000, endMs: 6000, dark: true },
  { index: 3, code: "03 / 07", label: "MANIFESTO", startMs: 6000, endMs: 9500, dark: false },
  { index: 4, code: "04 / 07", label: "FLATLINE", startMs: 9500, endMs: 13500, dark: true },
  { index: 5, code: "05 / 07", label: "ARSENAL", startMs: 13500, endMs: 17000, dark: false },
  { index: 6, code: "06 / 07", label: "VELOCITY", startMs: 17000, endMs: 19500, dark: false },
  { index: 7, code: "07 / 07", label: "SIGNATURE", startMs: 19500, endMs: 22000, dark: true },
];

const ORBIT_TECHS = ["Next.js", "Python", "FFmpeg", "TypeScript", "CyberSec"] as const;

function FilmManifestoStage({ onClose }: { onClose: () => void }) {
  const { soundEnabled, toggleSound } = useSound();
  const [elapsedMs, setElapsedMs] = useState(0);
  const [finished, setFinished] = useState(false);

  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const lastCueRef = useRef<string>("");
  const soundEnabledRef = useRef(soundEnabled);
  const onCloseRef = useRef(onClose);

  const elapsedRef = useRef(0);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    if (!soundEnabled) {
      soundEngine.stopAllFilmAudio();
    } else if (!finished) {
      soundEngine.unlock();
      soundEngine.startAmbientDrone(true);
      if (elapsedRef.current >= 11350 && elapsedRef.current < 12400) {
        soundEngine.startFlatline(true);
      }
    }
  }, [soundEnabled, finished]);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    soundEngine.stopAllFilmAudio();
  }, []);

  const scheduleTick = useCallback(() => {
    if (soundEnabledRef.current) {
      soundEngine.startAmbientDrone(true);
    }

    const tick = (now: number) => {
      const nextElapsed = Math.min(
        now - startTimeRef.current,
        TOTAL_DURATION_MS,
      );
      elapsedRef.current = nextElapsed;
      setElapsedMs(nextElapsed);

      if (nextElapsed >= TOTAL_DURATION_MS) {
        rafRef.current = null;
        setFinished(true);
        soundEngine.stopAllFilmAudio();
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const jumpToOffset = useCallback(
    (offsetMs: number) => {
      stopLoop();
      lastCueRef.current = "";
      elapsedRef.current = offsetMs;
      setFinished(false);
      setElapsedMs(offsetMs);
      startTimeRef.current = performance.now() - offsetMs;
      scheduleTick();
    },
    [scheduleTick, stopLoop],
  );

  const handleClose = useCallback(() => {
    stopLoop();
    soundEngine.playClick(soundEnabledRef.current);
    onCloseRef.current();
  }, [stopLoop]);

  const handleReplay = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playTelemetryBeep(soundEnabledRef.current, 1100);
    jumpToOffset(0);
  }, [jumpToOffset]);

  const jumpToScene = useCallback(
    (startMs: number) => {
      soundEngine.playClick(soundEnabledRef.current);
      jumpToOffset(startMs);
    },
    [jumpToOffset],
  );

  // Escape key & scroll lock while mounted
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [handleClose]);

  // Isolated 22s playback timer on mount — never resets on mouse move or parent updates
  useEffect(() => {
    lastCueRef.current = "";
    startTimeRef.current = performance.now();
    scheduleTick();

    return () => {
      stopLoop();
    };
  }, [scheduleTick, stopLoop]);

  const currentScene = useMemo(() => {
    for (let i = SCENES.length - 1; i >= 0; i -= 1) {
      if (elapsedMs >= SCENES[i].startMs) return SCENES[i];
    }
    return SCENES[0];
  }, [elapsedMs]);

  // Audio cue synchronization across all 7 scenes
  useEffect(() => {
    let cue = "";
    if (elapsedMs < 1450) cue = "s1-hello";
    else if (elapsedMs < 3000) cue = "s1-vinz";
    else if (elapsedMs < 3230) cue = "s2-flash1";
    else if (elapsedMs < 4550) cue = "s2-identity";
    else if (elapsedMs < 4730) cue = "s2-flash2";
    else if (elapsedMs < 6000) cue = "s2-arch";
    else if (elapsedMs < 7400) cue = "s3-manual";
    else if (elapsedMs < 9500) cue = "s3-stamp";
    else if (elapsedMs < 10270) cue = "s4-beat1";
    else if (elapsedMs < 10950) cue = "s4-beat2";
    else if (elapsedMs < 11350) cue = "s4-beat3";
    else if (elapsedMs < 12400) cue = "s4-flatline";
    else if (elapsedMs < 13500) cue = "s4-reboot";
    else if (elapsedMs < 14200) cue = "s5-arp-0";
    else if (elapsedMs < 14900) cue = "s5-arp-1";
    else if (elapsedMs < 15600) cue = "s5-arp-2";
    else if (elapsedMs < 16300) cue = "s5-arp-3";
    else if (elapsedMs < 17000) cue = "s5-arp-4";
    else if (elapsedMs < 17850) cue = "s6-cut1";
    else if (elapsedMs < 18700) cue = "s6-cut2";
    else if (elapsedMs < 19500) cue = "s6-cut3";
    else if (elapsedMs < 20050) cue = "s7-wipe";
    else cue = "s7-lockup";

    if (cue === lastCueRef.current) return;
    lastCueRef.current = cue;

    const enabled = soundEnabledRef.current;

    if (cue !== "s4-flatline") {
      soundEngine.stopFlatline();
    }

    switch (cue) {
      case "s1-hello":
      case "s1-vinz":
      case "s2-identity":
      case "s2-arch":
      case "s3-manual":
        soundEngine.playShutterClick(enabled);
        break;
      case "s2-flash1":
      case "s2-flash2":
        soundEngine.playInvertWhoosh(enabled);
        break;
      case "s3-stamp":
        soundEngine.playStamp(enabled);
        break;
      case "s4-beat1":
        soundEngine.playEcgPulse(enabled, 980);
        break;
      case "s4-beat2":
        soundEngine.playEcgPulse(enabled, 940);
        break;
      case "s4-beat3":
        soundEngine.playEcgPulse(enabled, 890);
        break;
      case "s4-flatline":
        soundEngine.startFlatline(enabled);
        break;
      case "s4-reboot":
        soundEngine.playRebootSwell(enabled);
        break;
      case "s5-arp-0":
        soundEngine.playArpeggioTick(enabled, 0);
        break;
      case "s5-arp-1":
        soundEngine.playArpeggioTick(enabled, 1);
        break;
      case "s5-arp-2":
        soundEngine.playArpeggioTick(enabled, 2);
        break;
      case "s5-arp-3":
        soundEngine.playArpeggioTick(enabled, 3);
        break;
      case "s5-arp-4":
        soundEngine.playArpeggioTick(enabled, 4);
        break;
      case "s6-cut1":
        soundEngine.playVelocityHit(enabled, 0);
        break;
      case "s6-cut2":
        soundEngine.playVelocityHit(enabled, 1);
        break;
      case "s6-cut3":
        soundEngine.playVelocityHit(enabled, 2);
        break;
      case "s7-wipe":
        soundEngine.playPixelWipeBlips(enabled);
        break;
      case "s7-lockup":
        soundEngine.playSignatureChord(enabled);
        break;
    }
  }, [elapsedMs]);

  const scene1SecondBeat = elapsedMs >= 1450;
  const scene2InvertFlash =
    (elapsedMs >= 3050 && elapsedMs < 3230) ||
    (elapsedMs >= 4550 && elapsedMs < 4730);
  const scene2NegativeBadge = elapsedMs < 4550;
  const scene3Stamped = elapsedMs >= 7400;

  // Scene 4 ECG phases (9.5s - 13.5s)
  const scene4InFlatline = elapsedMs >= 11350 && elapsedMs < 12400;
  const scene4Rebooted = elapsedMs >= 12400 && elapsedMs < 13500;
  const scene4Bpm =
    elapsedMs < 10270 ? "78" : elapsedMs < 11350 ? "42" : "00";

  // Scene 6 velocity cuts (17.0s - 19.5s)
  const scene6Stage =
    elapsedMs < 17850 ? 0 : elapsedMs < 18700 ? 1 : 2;

  const isDarkCanvas = useMemo(() => {
    if (currentScene.index === 2) return !scene2InvertFlash;
    if (currentScene.index === 6) return scene6Stage === 1;
    return currentScene.dark;
  }, [currentScene, scene2InvertFlash, scene6Stage]);

  const progressPct = Math.min(100, (elapsedMs / TOTAL_DURATION_MS) * 100);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="VinZ HQ 22-second Manifesto Film"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className={`fixed inset-0 z-50 flex flex-col justify-between overflow-hidden select-none transition-colors duration-75 ${
        isDarkCanvas
          ? "dark-surface bg-void text-canvas-elevated"
          : "bg-canvas text-ink"
      }`}
    >
      {/* Architectural Background Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-4 md:grid-cols-6"
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className={`border-r last:border-r-0 ${
              isDarkCanvas ? "border-hairline-dark" : "border-hairline"
            } ${idx >= 4 ? "hidden md:block" : ""}`}
          />
        ))}
      </div>

      {/* Corner Registration Crosshairs */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-4 font-mono text-xs opacity-60"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-4 font-mono text-xs opacity-60"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-14 left-4 font-mono text-xs opacity-60"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-14 right-4 font-mono text-xs opacity-60"
      >
        +
      </span>

      {/* Top Bar */}
      <header
        className={`relative z-20 flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2 sm:px-6 ${
          isDarkCanvas
            ? "border-hairline-dark bg-void/90"
            : "border-hairline bg-canvas/90"
        }`}
      >
        <div className="flex items-center gap-3 font-mono text-xs tracking-wider">
          <span className="inline-flex items-center gap-2 font-semibold">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 bg-emerald"
            />
            {currentScene.code} — {currentScene.label}
          </span>
          <span
            className={`hidden sm:inline ${
              isDarkCanvas ? "text-canvas-elevated/60" : "text-muted"
            }`}
          >
            [{(elapsedMs / 1000).toFixed(1)}s / 22.0s]
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Turn sound off" : "Turn sound on"}
            className={`inline-flex min-h-[44px] items-center gap-2 border px-3 font-mono text-xs uppercase tracking-wider transition-colors ${
              isDarkCanvas
                ? "border-hairline-dark hover:bg-canvas-elevated hover:text-void"
                : "border-ink hover:bg-ink hover:text-canvas-elevated"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            )}
            <span>{soundEnabled ? "SOUND ON" : "SOUND OFF"}</span>
          </button>

          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay film"
            className={`inline-flex min-h-[44px] items-center gap-1.5 border px-3 font-mono text-xs uppercase tracking-wider transition-colors ${
              isDarkCanvas
                ? "border-hairline-dark hover:bg-canvas-elevated hover:text-void"
                : "border-ink hover:bg-ink hover:text-canvas-elevated"
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span className="hidden sm:inline">REPLAY</span>
          </button>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close film"
            className={`inline-flex min-h-[44px] items-center gap-1.5 border px-3 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
              isDarkCanvas
                ? "border-canvas-elevated bg-canvas-elevated text-void hover:bg-void hover:text-canvas-elevated"
                : "border-ink bg-ink text-canvas-elevated hover:bg-canvas hover:text-ink"
            }`}
          >
            <span>CLOSE FILM</span>
            <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Center Stage */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-4 sm:px-10">
        {/* SCENE 01: INIT (0.0s - 3.0s) */}
        {currentScene.index === 1 && (
          <div className="w-full max-w-5xl">
            <div className="mb-6 flex items-center justify-between border-b border-hairline pb-3 font-mono text-[11px] tracking-widest text-muted">
              <span>{`CALIBRATION // SWISS-DUTCH GRID SYS.2026`}</span>
              <span>COORD: 06°12&apos;S 106°50&apos;E</span>
            </div>
            <motion.div
              key={scene1SecondBeat ? "vinz" : "hello"}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="text-center sm:text-left"
            >
              <p className="mb-3 font-mono text-xs tracking-widest text-muted">
                {scene1SecondBeat
                  ? "SIGNAL LOCKED // IDENTITY"
                  : "INITIATING SEQUENCE // 01"}
              </p>
              <h2 className="text-[clamp(3.2rem,14vw,10.5rem)] font-extrabold leading-[0.88] tracking-[-0.04em] uppercase">
                {scene1SecondBeat ? "I'M VINZ" : "HELLO"}
              </h2>
            </motion.div>
          </div>
        )}

        {/* SCENE 02: IDENTITY (3.0s - 6.0s) */}
        {currentScene.index === 2 && (
          <div className="flex w-full max-w-5xl flex-col items-center justify-center gap-8 md:flex-row md:justify-between">
            <div className="relative flex h-52 w-52 items-center justify-center border border-current sm:h-64 sm:w-64">
              <svg
                viewBox="0 0 200 200"
                className="h-full w-full"
                aria-hidden="true"
              >
                <line
                  x1="0"
                  y1="100"
                  x2="200"
                  y2="100"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.35"
                />
                <line
                  x1="100"
                  y1="0"
                  x2="100"
                  y2="200"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeOpacity="0.35"
                />
                <circle cx="100" cy="72" r="28" fill="currentColor" />
                <path
                  d="M44 182 C44 134, 70 112, 100 112 C130 112, 156 134, 156 182 Z"
                  fill="currentColor"
                />
                <rect
                  x="24"
                  y="24"
                  width="152"
                  height="152"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
              <span className="absolute top-2 left-2 font-mono text-[10px] tracking-widest">
                {`ID // 001`}
              </span>
              <span className="absolute bottom-2 right-2 font-mono text-[10px] tracking-widest">
                {scene2InvertFlash ? "INVERT" : "MONO"}
              </span>
            </div>

            <div className="text-center md:text-right">
              <div className="mb-3 inline-block border border-current px-3 py-1 font-mono text-xs tracking-widest uppercase">
                {scene2NegativeBadge ? "NEGATIVE" : "MODE: ARCHITECT"}
              </div>
              <h2 className="text-[clamp(2.4rem,8vw,6.2rem)] font-extrabold leading-[0.9] tracking-[-0.04em] uppercase">
                SYSTEMS
                <br />
                ARCHITECT
              </h2>
            </div>
          </div>
        )}

        {/* SCENE 03: MANIFESTO (6.0s - 9.5s) */}
        {currentScene.index === 3 && (
          <div className="relative flex w-full max-w-5xl flex-col items-center justify-center text-center">
            <p className="mb-4 font-mono text-xs tracking-widest text-muted uppercase">
              {`OPERATIONAL AUDIT // 2026`}
            </p>
            <div className="relative inline-block">
              <h2
                className={`text-[clamp(2.8rem,11vw,8.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em] uppercase transition-opacity duration-150 ${
                  scene3Stamped ? "text-muted/45" : "text-ink"
                }`}
              >
                MANUAL
                <br />
                WORK
              </h2>

              {scene3Stamped && (
                <motion.div
                  initial={{ scale: 1.8, opacity: 0, rotate: -14 }}
                  animate={{ scale: 1, opacity: 1, rotate: -6 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="border-4 border-ink bg-ink px-5 py-2 text-canvas-elevated sm:px-8 sm:py-3">
                    <span className="font-mono text-2xl font-bold tracking-[0.16em] uppercase sm:text-5xl">
                      OUTDATED
                    </span>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        )}

        {/* SCENE 04: FLATLINE (9.5s - 13.5s) */}
        {currentScene.index === 4 && (
          <div className="w-full max-w-5xl">
            <div className="mb-4 flex items-center justify-between border-b border-hairline-dark pb-3 font-mono text-xs tracking-wider">
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 ${
                    scene4Rebooted ? "bg-emerald" : "bg-canvas-elevated"
                  }`}
                />
                {`ECG TELEMETRY // OPS MONITOR`}
              </span>
              <span className="text-lg font-bold tracking-widest">
                {scene4Rebooted ? "SYS ACTIVE" : `${scene4Bpm} BPM`}
              </span>
            </div>

            <div className="relative mb-8 border border-hairline-dark bg-void p-4 sm:p-6">
              <svg
                viewBox="0 0 800 160"
                className="h-28 w-full sm:h-40"
                aria-label="Animated ECG heartbeat monitor"
              >
                <line x1="0" y1="80" x2="800" y2="80" stroke="#222226" strokeWidth="1" />
                <line x1="200" y1="0" x2="200" y2="160" stroke="#222226" strokeWidth="1" />
                <line x1="400" y1="0" x2="400" y2="160" stroke="#222226" strokeWidth="1" />
                <line x1="600" y1="0" x2="600" y2="160" stroke="#222226" strokeWidth="1" />

                {!scene4InFlatline && !scene4Rebooted ? (
                  <motion.path
                    d="M0,80 L110,80 L130,80 L145,62 L160,80 L175,80 L190,14 L205,142 L220,80 L255,80 L275,66 L295,80 L430,80 L450,80 L465,62 L480,80 L495,80 L510,14 L525,142 L540,80 L575,80 L595,66 L615,80 L800,80"
                    fill="none"
                    stroke="#F8F8F6"
                    strokeWidth="2.5"
                    initial={{ pathLength: 0.15, opacity: 0.7 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.1, ease: "linear" }}
                  />
                ) : scene4InFlatline ? (
                  <motion.line
                    x1="0"
                    y1="80"
                    x2="800"
                    y2="80"
                    stroke="#F8F8F6"
                    strokeWidth="2.5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4 }}
                  />
                ) : (
                  <motion.path
                    d="M0,80 L280,80 L300,80 L315,58 L330,80 L345,80 L360,18 L375,140 L390,80 L430,80 L450,64 L470,80 L800,80"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="2.5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                )}
              </svg>
            </div>

            {!scene4Rebooted ? (
              <div className="text-center">
                <p className="font-mono text-sm tracking-widest text-canvas-elevated/80 sm:text-xl">
                  R.I.P. REPETITIVE OPS — 2026 REBOOTED
                </p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col items-center gap-4 text-center"
              >
                <div className="inline-flex items-center gap-3 border-2 border-canvas-elevated bg-canvas-elevated px-6 py-3 text-void">
                  <span className="h-3 w-3 bg-emerald" aria-hidden="true" />
                  <span className="text-xl font-extrabold tracking-[-0.03em] uppercase sm:text-4xl">
                    AI ARCHITECT 2026—
                  </span>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* SCENE 05: ARSENAL (13.5s - 17.0s) */}
        {currentScene.index === 5 && (
          <div className="flex w-full max-w-5xl flex-col items-center justify-center gap-6 text-center">
            <h2 className="text-[clamp(2.5rem,9vw,6.4rem)] font-extrabold leading-[0.9] tracking-[-0.04em] uppercase">
              AI-FIRST
            </h2>

            <div className="relative flex h-[230px] w-[230px] items-center justify-center sm:h-[340px] sm:w-[340px]">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 9, ease: "linear" }}
                className="absolute inset-0 border border-ink/40"
              >
                <div className="absolute -top-1 -left-1 h-2 w-2 bg-ink" />
                <div className="absolute -bottom-1 -right-1 h-2 w-2 bg-ink" />
              </motion.div>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
                className="absolute inset-0"
              >
                {ORBIT_TECHS.map((tech, idx) => {
                  const angleDeg = (idx / ORBIT_TECHS.length) * 360 - 90;
                  const rad = (angleDeg * Math.PI) / 180;
                  const r = 44;
                  const left = 50 + r * Math.cos(rad);
                  const top = 50 + r * Math.sin(rad);

                  return (
                    <div
                      key={tech}
                      style={{
                        left: `${left}%`,
                        top: `${top}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                      className="absolute"
                    >
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{
                          repeat: Infinity,
                          duration: 14,
                          ease: "linear",
                        }}
                        className="border border-ink bg-canvas-elevated px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-ink uppercase whitespace-nowrap sm:text-xs"
                      >
                        {tech}
                      </motion.div>
                    </div>
                  );
                })}
              </motion.div>

              <div className="relative z-10 flex h-24 w-24 items-center justify-center border border-ink bg-ink text-canvas-elevated sm:h-28 sm:w-28">
                <span className="font-mono text-sm font-bold tracking-widest">
                  VINZ.SYS
                </span>
              </div>
            </div>
          </div>
        )}

        {/* SCENE 06: VELOCITY (17.0s - 19.5s) */}
        {currentScene.index === 6 && (
          <div className="flex w-full max-w-6xl flex-col items-center justify-center text-center">
            <p className="mb-4 font-mono text-xs tracking-widest opacity-70 uppercase">
              {`EXECUTION PROTOCOL // 0${scene6Stage + 1}`}
            </p>
            <motion.h2
              key={scene6Stage}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.12 }}
              className="text-[clamp(2.8rem,11vw,8.8rem)] font-extrabold leading-[0.88] tracking-[-0.04em] uppercase"
            >
              {scene6Stage === 0 && "HUMAN TASTE"}
              {scene6Stage === 1 && "AI SPEED"}
              {scene6Stage === 2 && (
                <span className="inline-flex flex-wrap items-center justify-center gap-4">
                  <span>SECURITY-FIRST</span>
                  <span
                    aria-hidden="true"
                    className="inline-block h-5 w-5 bg-emerald sm:h-7 sm:w-7"
                  />
                </span>
              )}
            </motion.h2>
          </div>
        )}

        {/* SCENE 07: SIGNATURE (19.5s - 22.0s) */}
        {currentScene.index === 7 && (
          <div className="relative w-full max-w-5xl">
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-20 grid grid-cols-8"
            >
              {Array.from({ length: 8 }).map((_, col) => (
                <motion.div
                  key={col}
                  initial={{ scaleY: 1 }}
                  animate={{ scaleY: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: col * 0.05,
                    ease: "easeInOut",
                  }}
                  style={{ transformOrigin: "top" }}
                  className="h-full w-full bg-canvas-elevated"
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.25 }}
              className="border border-hairline-dark bg-void p-6 text-center sm:p-12"
            >
              <div className="mb-4 inline-flex items-center gap-2 border border-hairline-dark px-3 py-1 font-mono text-xs tracking-widest text-canvas-elevated/80">
                <span className="h-2 w-2 bg-emerald" aria-hidden="true" />
                TRANSMISSION COMPLETE
              </div>
              <h2 className="text-[clamp(1.9rem,6vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em] uppercase">
                KEVIN FERDINAND LIEMAN
              </h2>
              <p className="mt-4 font-mono text-xs tracking-[0.2em] text-canvas-elevated/80 uppercase sm:text-base">
                {`AI SYSTEMS ARCHITECT // FOUNDER OF VINZ HQ`}
              </p>

              {finished && (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-canvas-elevated px-4 font-mono text-xs uppercase tracking-wider hover:bg-canvas-elevated hover:text-void"
                  >
                    <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    REPLAY FILM
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-canvas-elevated bg-canvas-elevated px-4 font-mono text-xs font-semibold uppercase tracking-wider text-void hover:bg-void hover:text-canvas-elevated"
                  >
                    <span>RETURN TO PORTFOLIO</span>
                    <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </div>

      {/* Bottom Progress Bar + Clickable Scene Tabs */}
      <footer
        className={`relative z-20 border-t px-4 py-3 sm:px-6 ${
          isDarkCanvas
            ? "border-hairline-dark bg-void/90"
            : "border-hairline bg-canvas/90"
        }`}
      >
        <div className="mb-2 grid grid-cols-7 gap-1">
          {SCENES.map((scene) => {
            const isActive = currentScene.index === scene.index;
            const isPassed = elapsedMs >= scene.endMs;
            return (
              <button
                key={scene.index}
                type="button"
                onClick={() => jumpToScene(scene.startMs)}
                aria-label={`Jump to scene ${scene.code} ${scene.label}`}
                className={`flex min-h-[36px] items-center justify-center border px-1 font-mono text-[10px] tracking-wider transition-colors ${
                  isActive
                    ? isDarkCanvas
                      ? "border-canvas-elevated bg-canvas-elevated font-bold text-void"
                      : "border-ink bg-ink font-bold text-canvas-elevated"
                    : isPassed
                      ? isDarkCanvas
                        ? "border-hairline-dark text-canvas-elevated/90"
                        : "border-ink/40 text-ink"
                      : isDarkCanvas
                        ? "border-hairline-dark text-canvas-elevated/45 hover:text-canvas-elevated"
                        : "border-hairline text-muted hover:text-ink"
                }`}
              >
                <span className="sm:hidden">0{scene.index}</span>
                <span className="hidden sm:inline">
                  0{scene.index} {scene.label}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className={`h-1 w-full ${
            isDarkCanvas ? "bg-hairline-dark" : "bg-hairline"
          }`}
        >
          <div
            className={`h-full transition-[width] duration-75 ${
              isDarkCanvas ? "bg-canvas-elevated" : "bg-ink"
            }`}
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </footer>
    </motion.div>
  );
}

export function FilmManifestoModal({ open, onClose }: FilmManifestoModalProps) {
  return (
    <AnimatePresence>
      {open && <FilmManifestoStage key="film-stage" onClose={onClose} />}
    </AnimatePresence>
  );
}
