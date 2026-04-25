import { AGENTS } from "@/lib/agents";

const BASELINE_DECISIONS = [
  { label: "Pricing", value: "€29/mo Pro tier" },
  { label: "ICP", value: "Solo founders + agencies" },
] as const;

export function MemoryAnimation() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-8 -inset-y-12 -z-10 hidden md:block"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(232,163,61,0.06)_0%,_transparent_60%)]" />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {AGENTS.map((agent) => (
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
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function DecisionChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 rounded-md border border-border bg-bg-inset px-2.5 py-1.5">
      <span className="h-1 w-1 rounded-full bg-fg-subtle" aria-hidden />
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
        {label}
      </span>
      <span className="text-xs text-fg-secondary">·</span>
      <span className="truncate text-xs text-fg-secondary">{value}</span>
    </div>
  );
}
