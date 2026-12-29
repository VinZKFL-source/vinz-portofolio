"use client";

import React, { useCallback, useState } from "react";
import { SoundProvider } from "@/components/SoundProvider";
import { HeaderNav } from "@/components/HeaderNav";
import { HeroSection } from "@/components/HeroSection";
import { SelectedWorksSection } from "@/components/SelectedWorksSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactFooterSection } from "@/components/ContactFooterSection";
import { FilmManifestoModal } from "@/components/FilmManifestoModal";
import { soundEngine } from "@/lib/sound";

function PortfolioShell() {
  const [filmOpen, setFilmOpen] = useState(false);

  const handleOpenFilm = useCallback(() => {
    soundEngine.unlock();
    setFilmOpen(true);
  }, []);

  const handleCloseFilm = useCallback(() => {
    setFilmOpen(false);
  }, []);

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <HeaderNav onOpenFilm={handleOpenFilm} />

      <main>
        <HeroSection onOpenFilm={handleOpenFilm} />
        <SelectedWorksSection />
        <CredentialsSection />
        <ContactFooterSection />
      </main>

      <FilmManifestoModal open={filmOpen} onClose={handleCloseFilm} />
    </div>
  );
}

export function PortfolioClient() {
  return (
    <SoundProvider>
      <PortfolioShell />
    </SoundProvider>
  );
}
