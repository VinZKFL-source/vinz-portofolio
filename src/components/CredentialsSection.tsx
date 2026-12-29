"use client";

import React, { useState } from "react";
import { Check, Copy, ShieldCheck } from "lucide-react";
import { CREDENTIALS_LIST } from "@/data/portfolio";
import { useSound } from "@/components/SoundProvider";

export function CredentialsSection() {
  const { playClick } = useSound();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyId = async (credentialId: string) => {
    playClick();
    try {
      await navigator.clipboard.writeText(credentialId);
      setCopiedId(credentialId);
      setTimeout(() => {
        setCopiedId((prev) => (prev === credentialId ? null : prev));
      }, 1800);
    } catch {
      // Clipboard fallback ignored cleanly if blocked
    }
  };

  return (
    <section id="credentials" className="border-b border-hairline bg-canvas">
      <div className="w-full">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-hairline px-4 py-6 sm:flex-row sm:items-end sm:px-6 lg:px-12 xl:px-16">
          <div>
            <p className="font-mono text-xs font-semibold tracking-widest text-muted">
              [03] SECURITY &amp; TECHNICAL CREDENTIALS
            </p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl xl:text-6xl">
              Verified Cybersecurity &amp; Blue Team Credentials
            </h2>
            <p className="mt-2 font-mono text-xs tracking-wider text-muted uppercase">
              PRINCIPAL ARCHITECT CREDENTIALS — KEVIN FERDINAND LIEMAN
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 border border-hairline bg-canvas-elevated px-3 py-1.5 font-mono text-xs font-medium tracking-wider text-ink">
            <ShieldCheck className="h-4 w-4 text-ink" strokeWidth={1.5} aria-hidden="true" />
            <span>SECURITY-FIRST FOUNDATION</span>
          </div>
        </div>

        {/* Desktop Table Header */}
        <div className="hidden grid-cols-12 border-b border-hairline bg-canvas-elevated px-4 py-3 font-mono text-[11px] font-semibold tracking-widest text-muted uppercase sm:px-6 lg:grid lg:px-12 xl:px-16">
          <div className="col-span-1">NO.</div>
          <div className="col-span-5">CREDENTIAL</div>
          <div className="col-span-2">ISSUER</div>
          <div className="col-span-2">ISSUED</div>
          <div className="col-span-2 text-right">CREDENTIAL ID</div>
        </div>

        {/* Architectural Rows */}
        <div className="divide-y divide-hairline">
          {CREDENTIALS_LIST.map((cred) => {
            const isCopied = copiedId === cred.credentialId;
            return (
              <div
                key={cred.id}
                className="grid grid-cols-1 gap-3 px-4 py-5 transition-colors hover:bg-canvas-elevated sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-4 lg:px-12 xl:px-16"
              >
                <div className="font-mono text-xs font-semibold text-muted lg:col-span-1">
                  {cred.index}
                </div>

                <div className="lg:col-span-5">
                  <h3 className="text-base font-bold tracking-[-0.01em] text-ink sm:text-lg">
                    {cred.title}
                  </h3>
                </div>

                <div className="font-mono text-xs font-medium text-ink lg:col-span-2">
                  <span className="text-muted lg:hidden">ISSUER: </span>
                  {cred.issuer}
                </div>

                <div className="font-mono text-xs text-muted lg:col-span-2">
                  {cred.issuedDate}
                </div>

                <div className="flex items-center justify-between gap-2 lg:col-span-2 lg:justify-end">
                  <span className="font-mono text-xs font-semibold tracking-wider text-ink">
                    ID: {cred.credentialId}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyId(cred.credentialId)}
                    aria-label={`Copy credential ID ${cred.credentialId}`}
                    className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center border border-hairline bg-canvas-elevated px-2 font-mono text-[10px] tracking-wider text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas-elevated"
                  >
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
