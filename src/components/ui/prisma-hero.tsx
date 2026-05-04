"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

// ── WordsPullUp ──────────────────────────────────────────────────────────────
interface WordsPullUpProps {
  text: string;
  className?: string;
  delay?: number;
}

export const WordsPullUp = ({
  text,
  className = "",
  delay = 0,
}: WordsPullUpProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(" ");

  return (
    <div ref={ref} className={`inline-flex flex-wrap gap-x-[0.22em] ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ y: 26, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{
            duration: 0.65,
            delay: delay + i * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
};

// ── ConnectionCanvas ─────────────────────────────────────────────────────────
// Five fixed nodes = the five Eleviq specialist agents.
// Every node is connected to every other (complete graph) because every agent
// reads the shared BusinessProfile — the same cross-agent memory the product sells.
// Amber data-pulses travel slowly along each edge, suggesting information flowing
// between specialists without resorting to a generic particle network.
function ConnectionCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Five agent positions (normalised 0–1), spread across the upper half of the card
    const NODES = [
      { x: 0.26, y: 0.32 }, // Business Strategy
      { x: 0.52, y: 0.17 }, // Offer Architect
      { x: 0.72, y: 0.35 }, // Marketing
      { x: 0.64, y: 0.60 }, // Finance
      { x: 0.35, y: 0.58 }, // Sales
    ] as const;

    // Complete graph — C(5,2) = 10 edges; all agents share context
    const EDGES: [number, number][] = [];
    for (let i = 0; i < NODES.length; i++)
      for (let j = i + 1; j < NODES.length; j++)
        EDGES.push([i, j]);

    const A = [232, 163, 61] as const; // #E8A33D

    const PULSE_DURATION = 8.0;  // seconds for one full traversal
    const STAGGER       = 0.85;  // phase offset between edges
    const LINE_A        = 0.05;  // edge line opacity
    const PULSE_A       = 0.18;  // peak pulse opacity
    const NODE_A        = 0.10;  // node opacity
    const NODE_R        = 2.5;   // node radius px
    const GLOW_R        = 9;     // pulse glow radius px

    const start = performance.now();
    let raf: number;

    function draw() {
      raf = requestAnimationFrame(draw);

      // Sync canvas pixel size to CSS size
      const W = canvas!.offsetWidth;
      const H = canvas!.offsetHeight;
      if (!W || !H) return;
      if (canvas!.width !== W || canvas!.height !== H) {
        canvas!.width  = W;
        canvas!.height = H;
      }

      ctx!.clearRect(0, 0, W, H);
      const t = (performance.now() - start) / 1000;

      // ── Edges ──
      EDGES.forEach(([ai, bi], ei) => {
        const na = NODES[ai], nb = NODES[bi];
        const x1 = na.x * W, y1 = na.y * H;
        const x2 = nb.x * W, y2 = nb.y * H;

        // Static connection line
        ctx!.strokeStyle = `rgba(${A[0]},${A[1]},${A[2]},${LINE_A})`;
        ctx!.lineWidth   = 0.6;
        ctx!.beginPath();
        ctx!.moveTo(x1, y1);
        ctx!.lineTo(x2, y2);
        ctx!.stroke();

        // Traveling data pulse (one per edge, staggered so they never synchronise)
        const phase = ((t + ei * STAGGER) % PULSE_DURATION) / PULSE_DURATION;

        // Fade in + out at the ends so each pulse gracefully appears and dissolves
        const alpha =
          phase < 0.10 ? (phase / 0.10) * PULSE_A :
          phase > 0.88 ? ((1 - phase) / 0.12) * PULSE_A :
          PULSE_A;

        const px = x1 + (x2 - x1) * phase;
        const py = y1 + (y2 - y1) * phase;

        const g = ctx!.createRadialGradient(px, py, 0, px, py, GLOW_R);
        g.addColorStop(0, `rgba(${A[0]},${A[1]},${A[2]},${alpha})`);
        g.addColorStop(1, `rgba(${A[0]},${A[1]},${A[2]},0)`);
        ctx!.fillStyle = g;
        ctx!.beginPath();
        ctx!.arc(px, py, GLOW_R, 0, Math.PI * 2);
        ctx!.fill();
      });

      // ── Nodes ──
      NODES.forEach(({ x, y }) => {
        const cx = x * W, cy = y * H;

        // Soft glow halo
        const g = ctx!.createRadialGradient(cx, cy, 0, cx, cy, 12);
        g.addColorStop(0, `rgba(${A[0]},${A[1]},${A[2]},${NODE_A})`);
        g.addColorStop(1, `rgba(${A[0]},${A[1]},${A[2]},0)`);
        ctx!.fillStyle = g;
        ctx!.beginPath();
        ctx!.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx!.fill();

        // Solid core dot
        ctx!.fillStyle = `rgba(${A[0]},${A[1]},${A[2]},${NODE_A * 1.6})`;
        ctx!.beginPath();
        ctx!.arc(cx, cy, NODE_R, 0, Math.PI * 2);
        ctx!.fill();
      });
    }

    draw();
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
    />
  );
}

// ── EleviqHero ───────────────────────────────────────────────────────────────
// Layers (back → front):
//   1. Wave-landscape canvas (AnimatedBackground, position:fixed, z-index:-10)
//      — perspective amber terrain; visible through the transparent card
//   2. ConnectionCanvas — 5 agent nodes, 10 amber data-pulse edges
//   3. Grain overlay    — analogue depth
//   4. Edge gradients   — readability
//   5. Localised amber orbs — hero-specific warmth
//   6. Content          — badge, headline, copy, CTAs
export function EleviqHero() {
  return (
    <section className="w-full px-3 pb-3 md:px-4 md:pb-4">
      <div
        className="relative overflow-hidden rounded-2xl md:rounded-[2rem]"
        style={{ minHeight: "540px", height: "calc(100svh - 4.75rem - 0.75rem)" }}
      >
        {/* ── Agent connection canvas ─────────────────────────────────────── */}
        <ConnectionCanvas />

        {/* ── Grain overlay ──────────────────────────────────────────────── */}
        <div className="pointer-events-none absolute inset-0 grain-overlay opacity-30" aria-hidden />

        {/* ── Edge gradients ─────────────────────────────────────────────── */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg/85 via-bg/5 to-bg/90" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg/50 via-transparent to-bg/50" aria-hidden />

        {/* ── Localised amber orbs ───────────────────────────────────────── */}
        <div
          aria-hidden
          className="animate-ambient-a pointer-events-none absolute -left-32 -top-24 h-[580px] w-[580px] rounded-full bg-accent blur-[180px]"
          style={{ opacity: 0.065 }}
        />
        <div
          aria-hidden
          className="animate-ambient-b pointer-events-none absolute -right-24 bottom-0 h-[440px] w-[440px] rounded-full bg-accent blur-[160px]"
          style={{ opacity: 0.042 }}
        />

        {/* ── Content ────────────────────────────────────────────────────── */}
        <div className="absolute inset-0 flex flex-col justify-between p-7 md:p-10 lg:p-14">

          {/* Top — status badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent-subtle px-3.5 py-2">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-fg-secondary">
                Web App
              </span>
              <span className="h-3 w-px bg-border-strong" aria-hidden />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                Coming soon
              </span>
            </div>
          </motion.div>

          {/* Bottom — headline + copy + CTAs */}
          <div className="flex flex-col gap-5">

            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted"
            >
              Smart Systems. Real Impact.
            </motion.p>

            {/* Display headline */}
            <h1 className="max-w-4xl text-balance font-medium tracking-tightest text-fg [font-size:clamp(2rem,4.8vw,4.75rem)] [line-height:1.05]">
              <WordsPullUp
                text="The only AI workspace that remembers your business."
                delay={0.15}
              />
            </h1>

            {/* Copy + CTA */}
            <div className="flex flex-col gap-5 pt-1 sm:flex-row sm:items-end sm:justify-between">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-md text-base text-fg-secondary"
              >
                Specialist agents that read your profile and recent decisions
                before every answer. Sharper in month six than in month one.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex shrink-0 flex-wrap items-center gap-2.5"
              >
                <Button href="/waitlist" size="lg">Join waitlist</Button>
                <Button href="#how-it-works" size="lg" variant="secondary">
                  See how it works
                </Button>
              </motion.div>
            </div>

            {/* Fine print */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="text-sm text-fg-subtle"
            >
              Free forever · No credit card required · Five specialist agents
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
