"use client";

import React, { useState } from "react";
import { Cpu, Layers, Minus, Plus, Video } from "lucide-react";
import { SELECTED_SYSTEMS, type SelectedSystem } from "@/data/portfolio";
import { useSound } from "@/components/SoundProvider";

function SystemIcon({ id }: { id: string }) {
  if (id === "devina") {
    return <Cpu className="h-4 w-4 text-ink" strokeWidth={1.5} aria-hidden="true" />;
  }
  if (id === "vinz-hq") {
    return <Layers className="h-4 w-4 text-ink" strokeWidth={1.5} aria-hidden="true" />;
  }
  return <Video className="h-4 w-4 text-ink" strokeWidth={1.5} aria-hidden="true" />;
}

function SystemRow({
  system,
  isExpanded,
  onToggle,
}: {
  system: SelectedSystem;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <article className="border-b border-hairline bg-canvas transition-colors hover:bg-canvas-elevated">
      {/* Entire row header acts as a native button to strictly toggle the inline accordion */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={`spec-${system.id}`}
        className="grid w-full grid-cols-1 gap-8 px-4 py-10 xl:py-14 text-left sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-12 xl:px-16"
      >
        {/* Index & Identity */}
        <div className="lg:col-span-4">
          <div className="mb-3 flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center border border-ink bg-canvas-elevated">
              <SystemIcon id={system.id} />
            </span>
            <span className="font-mono text-xs font-semibold tracking-widest text-muted">
              {`SYSTEM // ${system.index}`}
            </span>
          </div>
          <h3 className="text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl xl:text-5xl">
            {system.index} / {system.name}
          </h3>
          <p className="mt-1 font-mono text-xs tracking-wide text-muted">
            {system.subtitle}
          </p>
        </div>

        {/* Summary & Tags */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-6">
          <p className="text-base leading-relaxed text-ink">
            {system.summary}
          </p>

          <div className="flex flex-wrap gap-2">
            {system.tags.map((tag) => (
              <span
                key={tag}
                className="border border-hairline bg-canvas-elevated px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-ink"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Expandable Architecture Spec Trigger Badge */}
        <div className="flex items-start lg:col-span-2 lg:justify-end">
          <span
            className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 border px-4 font-mono text-xs font-medium tracking-wider transition-colors lg:w-auto ${
              isExpanded
                ? "border-ink bg-ink text-canvas-elevated"
                : "border-ink bg-canvas-elevated text-ink"
            }`}
          >
            <span>{isExpanded ? "HIDE SPECS" : "VIEW SPECS"}</span>
            {isExpanded ? (
              <Minus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Plus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </span>
        </div>
      </button>

      {/* Expandable Technical Architecture Drawer */}
      {isExpanded && (
        <div
          id={`spec-${system.id}`}
          className="border-t border-hairline bg-canvas-elevated px-4 py-6 sm:px-6 lg:px-12 xl:px-16"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mb-1.5 font-mono text-[11px] font-semibold tracking-widest text-muted uppercase">
                ARCHITECTURE NOTES
              </p>
              <p className="text-sm leading-relaxed text-ink">
                {system.architecture}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
              {system.telemetrySpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="border border-hairline bg-canvas p-3.5"
                >
                  <p className="font-mono text-[10px] tracking-widest text-muted uppercase">
                    {spec.label}
                  </p>
                  <p className="mt-1.5 font-mono text-xs font-semibold text-ink">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

export function SelectedWorksSection() {
  const { playClick } = useSound();
  const [expandedId, setExpandedId] = useState<string | null>("devina");

  return (
    <section id="work" className="border-b border-hairline bg-canvas">
      <div className="w-full">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-hairline px-4 py-6 sm:flex-row sm:items-end sm:px-6 lg:px-12 xl:px-16">
          <div>
            <p className="font-mono text-xs font-semibold tracking-widest text-muted">
              [01] SELECTED WORKS
            </p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl xl:text-6xl">
              Selected Work, With Receipts
            </h2>
          </div>
          <p className="font-mono text-xs tracking-wider text-muted">
            {`03 DEPLOYED ARCHITECTURES // EXPAND FOR SPECS`}
          </p>
        </div>

        {/* Architectural Rows */}
        <div>
          {SELECTED_SYSTEMS.map((system) => (
            <SystemRow
              key={system.id}
              system={system}
              isExpanded={expandedId === system.id}
              onToggle={() => {
                playClick();
                setExpandedId((prev) => (prev === system.id ? null : system.id));
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
