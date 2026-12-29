"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageSquare,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/portfolio";
import { useSound } from "@/components/SoundProvider";

export function ContactFooterSection() {
  const { playClick } = useSound();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    "Hello Kevin",
  )}`;
  const whatsappHref = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
    "Hi Kevin, I found your portfolio.",
  )}`;

  const copyEmail = async () => {
    playClick();
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section
      id="contact"
      className="dark-surface bg-void text-canvas-elevated"
    >
      <div className="w-full">
        {/* Section Header + Headline */}
        <div className="border-b border-hairline-dark px-4 py-10 sm:px-6 sm:py-14 lg:px-12 xl:px-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs font-semibold tracking-widest text-canvas-elevated/70">
              [03] CONTACT
            </p>
            <span className="inline-flex items-center gap-2 border border-hairline-dark px-3 py-1 font-mono text-[11px] tracking-wider text-canvas-elevated">
              <span aria-hidden="true" className="h-2 w-2 bg-emerald" />
              TANGERANG, INDONESIA — REMOTE
            </span>
          </div>

          <h2 className="max-w-6xl text-[clamp(2.25rem,5.5vw,6rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-canvas-elevated">
            Work, credentials, and ways to reach me.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-canvas-elevated/80 sm:text-lg">
            I am a Computer Science student at Binus University working on AI
            agents, cybersecurity, short-form video, and web projects.
          </p>
        </div>

        {/* Interactive Direct Contact Grid */}
        <div className="grid grid-cols-1 divide-y divide-hairline-dark border-b border-hairline-dark md:grid-cols-2 md:divide-y-0 lg:grid-cols-5">
          {/* 1. Email Order (Copy + Mailto) */}
          <div className="flex flex-col justify-between gap-6 border-hairline-dark p-6 md:border-r md:border-b lg:border-b-0">
            <div>
              <p className="font-mono text-[11px] tracking-widest text-canvas-elevated/60">
                01 // EMAIL
              </p>
              <p className="mt-3 font-mono text-sm font-semibold break-all text-canvas-elevated sm:text-base">
                {CONTACT_INFO.email}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={mailtoHref}
                onClick={playClick}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 border border-canvas-elevated bg-canvas-elevated px-3 font-mono text-xs font-semibold tracking-wider text-void transition-colors hover:bg-void hover:text-canvas-elevated"
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>SEND EMAIL</span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-hairline-dark px-3 font-mono text-xs tracking-wider text-canvas-elevated transition-colors hover:border-canvas-elevated"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald" strokeWidth={1.5} aria-hidden="true" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 2. X (Twitter) DM */}
          <div className="flex flex-col justify-between gap-6 border-hairline-dark p-6 md:border-b lg:border-r lg:border-b-0">
            <div>
              <p className="font-mono text-[11px] tracking-widest text-canvas-elevated/60">
                02 // X (TWITTER) DM
              </p>
              <p className="mt-3 font-mono text-base font-semibold text-canvas-elevated">
                {CONTACT_INFO.xHandle}
              </p>
            </div>

            <a
              href={CONTACT_INFO.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="inline-flex min-h-[44px] items-center justify-between border border-hairline-dark px-4 font-mono text-xs font-medium tracking-wider text-canvas-elevated transition-colors hover:border-canvas-elevated hover:bg-canvas-elevated hover:text-void"
            >
              <span>OPEN X PROFILE</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>

          {/* 3. WhatsApp Direct */}
          <div className="flex flex-col justify-between gap-6 border-hairline-dark p-6 md:border-r">
            <div>
              <p className="font-mono text-[11px] tracking-widest text-canvas-elevated/60">
                03 // WHATSAPP DIRECT
              </p>
              <p className="mt-3 font-mono text-base font-semibold text-canvas-elevated">
                {CONTACT_INFO.whatsappDisplay}
              </p>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="inline-flex min-h-[44px] items-center justify-between border border-hairline-dark px-4 font-mono text-xs font-medium tracking-wider text-canvas-elevated transition-colors hover:border-canvas-elevated hover:bg-canvas-elevated hover:text-void"
            >
              <span className="inline-flex items-center gap-2">
                <MessageSquare className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                MESSAGE ON WHATSAPP
              </span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>

          {/* 4. TikTok Clips */}
          <div className="flex flex-col justify-between gap-6 border-hairline-dark p-6 md:border-r lg:border-r">
            <div>
              <p className="font-mono text-[11px] tracking-widest text-canvas-elevated/60">
                04 // TIKTOK CLIPS
              </p>
              <p className="mt-3 font-mono text-sm font-semibold break-all text-canvas-elevated">
                {CONTACT_INFO.tiktokFootballHandle}
                <br />
                {CONTACT_INFO.tiktokFunnyHandle}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={CONTACT_INFO.tiktokFootballUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="inline-flex min-h-[44px] items-center justify-between border border-hairline-dark px-4 font-mono text-xs font-medium tracking-wider text-canvas-elevated transition-colors hover:border-canvas-elevated hover:bg-canvas-elevated hover:text-void"
              >
                <span>FOOTBALL CLIPS</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={CONTACT_INFO.tiktokFunnyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="inline-flex min-h-[44px] items-center justify-between border border-hairline-dark px-4 font-mono text-xs font-medium tracking-wider text-canvas-elevated transition-colors hover:border-canvas-elevated hover:bg-canvas-elevated hover:text-void"
              >
                <span>FUNNY CLIPS</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 5. LinkedIn Profile */}
          <div className="flex flex-col justify-between gap-6 p-6">
            <div>
              <p className="font-mono text-[11px] tracking-widest text-canvas-elevated/60">
                05 // LINKEDIN PROFILE
              </p>
              <p className="mt-3 font-mono text-sm font-semibold break-all text-canvas-elevated">
                {CONTACT_INFO.linkedinDisplay}
              </p>
            </div>

            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="inline-flex min-h-[44px] items-center justify-between border border-hairline-dark px-4 font-mono text-xs font-medium tracking-wider text-canvas-elevated transition-colors hover:border-canvas-elevated hover:bg-canvas-elevated hover:text-void"
            >
              <span>OPEN LINKEDIN</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Footer Bar */}
        <footer className="flex flex-col items-start justify-between gap-3 px-4 py-6 font-mono text-[11px] tracking-widest text-canvas-elevated/65 sm:flex-row sm:items-center sm:px-6 lg:px-12 xl:px-16">
          <p>© 2026 KEVIN FERDINAND LIEMAN. ALL RIGHTS RESERVED.</p>
          <p>SWISS-DUTCH ARCHITECTURAL SYSTEM // JAKARTA — US &amp; EU</p>
        </footer>
      </div>
    </section>
  );
}
