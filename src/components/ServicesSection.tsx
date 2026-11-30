"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { SERVICES_LIST } from "@/data/portfolio";
import { useSound } from "@/components/SoundProvider";

interface ServicesSectionProps {
  onSelectScope: (scope: string) => void;
}

export function ServicesSection({ onSelectScope }: ServicesSectionProps) {
  const { playClick } = useSound();

  const handleRequestScope = (scopePreset: string) => {
    playClick();
    onSelectScope(scopePreset);
    const target = document.getElementById("contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="border-b border-hairline bg-canvas-elevated">
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-hairline px-4 py-6 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <div>
            <p className="font-mono text-xs font-semibold tracking-widest text-muted">
              [02] WHAT I BUILD — CUSTOM SCOPE
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
              Engineering Capabilities
            </h2>
          </div>
          <p className="font-mono text-xs tracking-wider text-muted">
            ENGAGEMENT BY CUSTOM PROPOSAL // US &amp; EU REMOTE
          </p>
        </div>

        {/* 5 Crisp Bordered Grid Blocks (Asymmetric editorial 2-col / 3-col span) */}
        <div className="grid grid-cols-1 divide-y divide-hairline md:grid-cols-6 md:divide-y-0">
          {SERVICES_LIST.map((service, idx) => {
            // First 2 blocks span 3 cols each (50/50 flagship); next 3 blocks span 2 cols each (33/33/33)
            const spanClass =
              idx < 2 ? "md:col-span-3" : "md:col-span-2";
            const borderClass =
              idx === 0
                ? "md:border-r md:border-b border-hairline"
                : idx === 1
                  ? "md:border-b border-hairline"
                  : idx < 4
                    ? "md:border-r border-hairline"
                    : "";

            return (
              <div
                key={service.id}
                className={`flex flex-col justify-between gap-6 p-6 sm:p-8 ${spanClass} ${borderClass}`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between border-b border-hairline pb-3">
                    <span className="font-mono text-xs font-semibold tracking-widest text-muted">
                      SCOPE // {service.index}
                    </span>
                    <span className="font-mono text-[11px] tracking-wider text-muted">
                      CUSTOM BUILD
                    </span>
                  </div>

                  <h3 className="text-xl font-bold leading-snug tracking-[-0.02em] text-ink sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink/85 sm:text-base">
                    {service.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="border border-hairline bg-canvas px-2 py-1 font-mono text-[11px] text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleRequestScope(service.scopePreset)}
                    className="inline-flex min-h-[44px] w-full items-center justify-between border border-ink bg-canvas px-4 font-mono text-xs font-semibold tracking-wider text-ink transition-colors hover:bg-ink hover:text-canvas-elevated"
                  >
                    <span>Request Custom Scope</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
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
