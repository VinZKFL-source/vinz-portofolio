"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { HERO_CAPABILITIES } from "@/data/portfolio";
import { useSound } from "@/components/SoundProvider";

interface HeroSectionProps {
  onOpenFilm: () => void;
}

function formatJakartaTime(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

function padCoord(val: number): string {
  return String(Math.max(0, Math.round(val))).padStart(4, "0");
}

function CursorCoordinates() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let frameId: number | null = null;
    let latestX = 0;
    let latestY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (frameId === null) {
        frameId = requestAnimationFrame(() => {
          setCursorPos({ x: latestX, y: latestY });
          frameId = null;
        });
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <span className="tabular-nums">
      X {padCoord(cursorPos.x)} &nbsp; Y {padCoord(cursorPos.y)}
    </span>
  );
}

export function HeroSection({ onOpenFilm }: HeroSectionProps) {
  const { playClick } = useSound();
  const [jakartaTime, setJakartaTime] = useState<string>("--:--:--");

  useEffect(() => {
    const updateClock = () => setJakartaTime(formatJakartaTime(new Date()));
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative border-b border-hairline bg-canvas"
    >
      {/* Registration Crosshairs at Hero Perimeter */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-2 font-mono text-xs text-muted"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 right-2 font-mono text-xs text-muted"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-2 font-mono text-xs text-muted"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2 font-mono text-xs text-muted"
      >
        +
      </span>

      <div className="mx-auto max-w-[1440px] px-4 pt-8 pb-0 sm:px-6 lg:px-8">
        {/* Upper Editorial Grid */}
        <div className="grid grid-cols-1 gap-8 border-b border-hairline pb-8 lg:grid-cols-12 lg:gap-0">
          {/* Top-Left Editorial Tagline + Live Status */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7 lg:border-r lg:border-hairline lg:pr-8">
            <div className="inline-flex w-fit items-center gap-2.5 border border-hairline bg-canvas-elevated px-3 py-1.5 font-mono text-[11px] font-medium tracking-wider text-ink">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0 bg-emerald"
              />
              <span>
                AVAILABLE FOR CLIP, UGC &amp; LANDING PAGE PROJECTS — REMOTE
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs tracking-widest text-muted uppercase">
                KEVIN FERDINAND LIEMAN (VINZ) — FOUNDER OF VINZ HQ
              </p>
              <p className="max-w-xl text-2xl font-bold leading-tight tracking-[-0.02em] text-ink sm:text-3xl">
                Designed by eye. Scaled with AI.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => {
                  playClick();
                  onOpenFilm();
                }}
                className="inline-flex min-h-[44px] items-center gap-2.5 border border-ink bg-canvas px-4 font-mono text-xs font-medium tracking-wider text-ink transition-colors hover:bg-ink hover:text-canvas-elevated"
              >
                <Play className="h-3 w-3 fill-current" strokeWidth={1.5} aria-hidden="true" />
                <span>WATCH 22S MANIFESTO FILM</span>
              </button>
            </div>
          </div>

          {/* Center-Right Vertical Capability Index List */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:pl-8">
            <div className="mb-3 flex items-center justify-between border-b border-hairline pb-2 font-mono text-[11px] tracking-widest text-muted">
              <span>CAPABILITY INDEX</span>
              <span>SYS // 03</span>
            </div>

            <ul className="divide-y divide-hairline border-b border-hairline">
              {HERO_CAPABILITIES.map((cap) => (
                <li
                  key={cap}
                  className="flex items-center justify-between py-2.5 font-mono text-xs font-medium tracking-wider text-ink sm:text-[13px]"
                >
                  <span>+ {cap}</span>
                  <span className="text-[11px] text-muted" aria-hidden="true">
                    {cap.includes("FOUNDING PILOT") ? "PILOT" : "READY"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Massive Edge-to-Edge Display Headline */}
        <div className="border-b border-hairline py-6 sm:py-10">
          <h1 className="w-full text-[clamp(2.85rem,13.1vw,11.75rem)] font-extrabold leading-[0.86] tracking-[-0.04em] text-ink uppercase">
            AI ARCHITECT
          </h1>
        </div>

        {/* Bottom HUD Bar */}
        <div className="grid grid-cols-1 items-center gap-4 py-4 md:grid-cols-12">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs tracking-wider text-muted md:col-span-7">
            <span className="text-ink">
              JKT {jakartaTime} WIB / UTC+7
            </span>
            <CursorCoordinates />
          </div>

          <div className="flex justify-start md:col-span-5 md:justify-end">
            <a
              href="#contact"
              onClick={playClick}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-3 border border-ink bg-ink px-6 font-mono text-xs font-semibold tracking-wider text-canvas-elevated transition-colors hover:bg-canvas-elevated hover:text-ink sm:w-auto"
            >
              <span>START A PROJECT</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
