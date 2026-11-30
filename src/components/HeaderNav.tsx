"use client";

import React, { useState } from "react";
import { Menu, Play, Volume2, VolumeX, X } from "lucide-react";
import { useSound } from "@/components/SoundProvider";

interface HeaderNavProps {
  onOpenFilm: () => void;
}

const NAV_LINKS = [
  { href: "#work", label: "WORK" },
  { href: "#services", label: "SERVICES" },
  { href: "#credentials", label: "CREDENTIALS" },
  { href: "#contact", label: "CONTACT" },
] as const;

export function HeaderNav({ onOpenFilm }: HeaderNavProps) {
  const { soundEnabled, toggleSound, playClick } = useSound();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-[2px]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <a
          href="#top"
          onClick={() => {
            playClick();
            setMobileMenuOpen(false);
          }}
          className="inline-flex min-h-[56px] items-center font-sans text-lg font-extrabold tracking-[-0.04em] text-ink sm:text-xl"
        >
          VINZ HQ.
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={playClick}
              className="inline-flex min-h-[44px] items-center px-3 font-mono text-xs font-medium tracking-wider text-ink transition-colors hover:bg-ink hover:text-canvas-elevated"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playClick();
              onOpenFilm();
            }}
            className="inline-flex min-h-[44px] items-center gap-2 border border-ink bg-canvas-elevated px-3.5 font-mono text-xs font-semibold tracking-wider text-ink transition-colors hover:bg-ink hover:text-canvas-elevated"
          >
            <Play className="h-3 w-3 fill-current" strokeWidth={1.5} aria-hidden="true" />
            <span>FILM</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Mute synthesized audio" : "Enable synthesized audio"}
            aria-pressed={soundEnabled}
            className={`hidden min-h-[44px] items-center gap-2 border px-3 font-mono text-xs tracking-wider transition-colors sm:inline-flex ${
              soundEnabled
                ? "border-ink bg-ink text-canvas-elevated"
                : "border-hairline bg-canvas text-ink hover:border-ink"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            )}
            <span>{soundEnabled ? "SOUND ON" : "SOUND OFF"}</span>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => {
              playClick();
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-hairline bg-canvas text-ink hover:border-ink md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-canvas-elevated px-4 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-hairline border border-hairline">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  playClick();
                  setMobileMenuOpen(false);
                }}
                className="flex min-h-[44px] items-center justify-between px-4 font-mono text-xs font-medium tracking-wider text-ink hover:bg-ink hover:text-canvas-elevated"
              >
                <span>{item.label}</span>
                <span aria-hidden="true">+</span>
              </a>
            ))}
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              className="flex min-h-[44px] items-center justify-between px-4 font-mono text-xs font-medium tracking-wider text-ink hover:bg-ink hover:text-canvas-elevated"
            >
              <span>{soundEnabled ? "SOUND ON" : "SOUND OFF"}</span>
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
