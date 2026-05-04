"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

// ── Perspective wave-landscape background ─────────────────────────────────────
// Inspired by dark digital-terrain animations: organic rolling wave slices drawn
// in perspective, amber (#E8A33D) against near-black. A horizon glow and scattered
// particles complete the depth. Runs at 30fps on Canvas 2D; no GPU required.
//
// Algorithm:
//   • 58 depth slices, drawn back-to-front (painter's algorithm)
//   • Each slice = one horizontal wave curve, perspective-scaled to a vanishing point
//   • Wave height = sum of 5 sine harmonics at independent frequencies/speeds
//   • 270 particles sit on the wave surface; their positions are fixed in (x,z)
//     and move in y with the wave — same projection as their host slice
export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // ── Constants ─────────────────────────────────────────────────────────────
    const SLICES   = 58;   // depth resolution
    const COLS     = 92;   // horizontal samples per slice
    const N_PTCL   = 270;  // ambient particles
    const FPS      = 30;
    const FRAME_MS = 1000 / FPS;
    const R = 232, G = 163, B = 61; // #E8A33D
    const rgba = (a: number) => `rgba(${R},${G},${B},${a})`;

    // ── Wave height (world units) ─────────────────────────────────────────────
    // x ∈ [0,1], z ∈ [0,1] (0=near foreground, 1=far horizon), t = seconds
    // Five harmonics: primary swell → secondary → tertiary → two detail layers
    function wh(x: number, z: number, t: number): number {
      const w1 = Math.sin(x * Math.PI * 2.1 + z * 2.5  + t * 0.26) * 0.43;
      const w2 = Math.sin(x * Math.PI * 1.4 - z * 1.9  + t * 0.19) * 0.27;
      const w3 = Math.sin(x * Math.PI * 0.9 + z * 1.5  + t * 0.14) * 0.21;
      const d1 = Math.sin(x * Math.PI * 5.4 + z * 5.8  + t * 0.54) * 0.11;
      const d2 = Math.sin(x * Math.PI * 3.9 - z * 3.6  - t * 0.37) * 0.09;
      return w1 + w2 + w3 + d1 + d2;
    }

    // ── Particles: even distribution via golden-ratio spiral ─────────────────
    const PHI = 1.6180339887;
    const particles = Array.from({ length: N_PTCL }, (_, i) => ({
      x: (i * PHI)         % 1, // horizontal
      z: (i * PHI * PHI)   % 1, // depth (0=near, 1=far)
      r: 0.85 + (i % 4) * 0.30, // base radius
    }));

    // ── Projection helpers ───────────────────────────────────────────────────
    // front ∈ [0,1]: 0 = at horizon, 1 = at foreground
    // psp: perspective scale — objects shrink as they recede
    function perspScale(front: number) {
      return Math.pow(front + 0.008, 0.55); // 0.55 gives mild, wide-FOV perspective
    }

    // ── Per-frame draw ────────────────────────────────────────────────────────
    function frame(W: number, H: number, t: number) {
      ctx!.clearRect(0, 0, W, H);

      const hY = H * 0.36; // horizon Y — slightly below midpoint for "eye-level" feel

      // Horizon ambient glow — subtle warmth at the convergence point
      const grd = ctx!.createRadialGradient(W / 2, hY, 0, W / 2, hY, W * 0.52);
      grd.addColorStop(0, rgba(0.060));
      grd.addColorStop(0.45, rgba(0.018));
      grd.addColorStop(1, rgba(0));
      ctx!.fillStyle = grd;
      ctx!.fillRect(0, 0, W, H);

      // ── Wave slices (back → front) ─────────────────────────────────────────
      for (let si = 0; si < SLICES; si++) {
        // si=0 → furthest slice (front≈0), si=SLICES-1 → nearest (front=1)
        const front = si / (SLICES - 1);
        const depth = 1 - front;
        const psp   = perspScale(front);

        // Vertical baseline for this slice: starts at horizon, fans out to bottom
        const baseY = hY + (H - hY) * 0.96 * Math.pow(front, 1.65);
        // Horizontal span: full width at foreground, converges to a point at horizon
        const hSpan = W * 0.5 * psp;

        const opacity = 0.036 + psp * 0.172;
        const lw      = 0.25  + psp * 0.95;

        ctx!.beginPath();
        for (let ci = 0; ci <= COLS; ci++) {
          const xn = ci / COLS;
          const wx = (xn - 0.5) * 2; // −1 → 1
          const h  = wh(xn, depth, t);
          const sx = W / 2 + wx * hSpan;
          const sy = baseY - h * 178 * psp;
          ci === 0 ? ctx!.moveTo(sx, sy) : ctx!.lineTo(sx, sy);
        }

        ctx!.strokeStyle = rgba(opacity);
        ctx!.lineWidth   = lw;
        ctx!.stroke();
      }

      // ── Particles ──────────────────────────────────────────────────────────
      for (const p of particles) {
        const front = 1 - p.z;
        const depth = p.z;
        const psp   = perspScale(front);

        const baseY = hY + (H - hY) * 0.96 * Math.pow(front, 1.65);
        const hSpan = W * 0.5 * psp;
        const wx    = (p.x - 0.5) * 2;
        const h     = wh(p.x, depth, t);

        const sx = W / 2 + wx * hSpan;
        const sy = baseY - h * 178 * psp;

        // Skip particles that project above the horizon (would look floating in sky)
        if (sy < hY - 8) continue;

        const op = 0.10 + psp * 0.34;
        const r  = p.r * psp * 2.2;

        // Soft glow aura + solid core
        const glow = ctx!.createRadialGradient(sx, sy, 0, sx, sy, r * 2.8);
        glow.addColorStop(0, rgba(op * 0.6));
        glow.addColorStop(1, rgba(0));
        ctx!.fillStyle = glow;
        ctx!.beginPath();
        ctx!.arc(sx, sy, r * 2.8, 0, Math.PI * 2);
        ctx!.fill();

        ctx!.fillStyle = rgba(op);
        ctx!.beginPath();
        ctx!.arc(sx, sy, r, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    // ── RAF loop ──────────────────────────────────────────────────────────────
    const start = performance.now();
    let raf: number;
    let prev = 0;

    function loop(now: number) {
      raf = requestAnimationFrame(loop);
      if (now - prev < FRAME_MS) return;
      prev = now;

      // Sync canvas pixel resolution to CSS layout size
      const W = canvas!.offsetWidth;
      const H = canvas!.offsetHeight;
      if (!W || !H) return;
      if (canvas!.width !== W || canvas!.height !== H) {
        canvas!.width  = W;
        canvas!.height = H;
      }

      frame(W, H, (now - start) / 1000);
    }

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-10 block h-screen w-screen"
      aria-hidden
    />
  );
}
