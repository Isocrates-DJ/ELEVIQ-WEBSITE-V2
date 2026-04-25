"use client";

import { motion } from "framer-motion";
import { AGENTS } from "@/lib/agents";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const BASELINE_DECISIONS = [
  { label: "Pricing", value: "€29/mo Pro tier" },
  { label: "ICP", value: "Solo founders + agencies" },
] as const;

const PROPAGATING_DECISION = {
  label: "Channel",
  value: "LinkedIn organic",
} as const;

const CYCLE_SECONDS = 6;
// Per-card normalized fade-in start (within the 6s loop). Cascade across the
// three cards completes in ~1.4s, holds visible until ~5.1s, fades out by 6s.
const CARD_CASCADE_OFFSETS = [0.05, 0.13, 0.21] as const;

export function MemoryAnimation() {
  const reduced = useReducedMotion();

  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-8 -inset-y-12 -z-10 hidden md:block"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(232,163,61,0.06)_0%,_transparent_60%)]" />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {AGENTS.map((agent, i) => (
          <article
            key={agent.slug}
            className="relative overflow-hidden rounded-lg border border-border bg-bg-elevated p-6"
          >
            <header className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: agent.color }}
                  aria-hidden
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-secondary">
                  {agent.shortName}
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">
                {agent.initials}
              </span>
            </header>

            <p className="mt-6 text-sm leading-relaxed text-fg-muted">
              {agent.role}
            </p>

            <div className="mt-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">
                Decisions in context
              </p>
              <ul className="mt-3 space-y-1.5">
                {BASELINE_DECISIONS.map((d) => (
                  <li key={d.label}>
                    <DecisionChip label={d.label} value={d.value} />
                  </li>
                ))}
                <li>
                  {reduced ? (
                    <DecisionChip
                      label={PROPAGATING_DECISION.label}
                      value={PROPAGATING_DECISION.value}
                      highlighted
                    />
                  ) : (
                    <PropagatingChip offset={CARD_CASCADE_OFFSETS[i]} />
                  )}
                </li>
              </ul>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">
        A decision saved in one agent appears in the others
      </p>
    </div>
  );
}

function PropagatingChip({ offset }: { offset: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{
        opacity: [0, 0, 1, 1, 0],
        y: [6, 6, 0, 0, 0],
      }}
      transition={{
        duration: CYCLE_SECONDS,
        times: [0, offset, offset + 0.06, 0.85, 1],
        repeat: Infinity,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="will-change-[opacity,transform]"
    >
      <DecisionChip
        label={PROPAGATING_DECISION.label}
        value={PROPAGATING_DECISION.value}
        highlighted
      />
    </motion.div>
  );
}

function DecisionChip({
  label,
  value,
  highlighted = false,
}: {
  label: string;
  value: string;
  highlighted?: boolean;
}) {
  return (
    <div
      className={
        "flex items-center gap-2 rounded-md border px-2.5 py-1.5 " +
        (highlighted
          ? "border-accent/40 bg-accent/[0.06]"
          : "border-border bg-bg-inset")
      }
    >
      <span
        className={
          "h-1 w-1 rounded-full " +
          (highlighted ? "bg-accent" : "bg-fg-subtle")
        }
        aria-hidden
      />
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
        {label}
      </span>
      <span className="text-xs text-fg-subtle">·</span>
      <span className="truncate text-xs text-fg-secondary">{value}</span>
    </div>
  );
}
