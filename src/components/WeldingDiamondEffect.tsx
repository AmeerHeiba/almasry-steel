"use client";

import { useEffect, useRef } from "react";

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
}

interface TrailPoint {
  x: number;
  y: number;
  heat: number; // 1.0 = white-hot molten -> 0.0 = cooled weld seam
}

/**
 * High-performance desktop-only Canvas overlay for the Hero Diamond Frame.
 * - Zero overhead on mobile (< 1024px) & respects prefers-reduced-motion.
 * - Deferred start after initial paint so LCP/TBT remain untouched.
 * - Auto-pauses when scrolled out of viewport via IntersectionObserver.
 */
export default function WeldingDiamondEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Never run on mobile/tablet where the diamond is hidden, or when user prefers reduced motion
    if (
      window.innerWidth < 1024 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Canvas is oversized around the 360x360 container (560x560) so sparks fly freely beyond the frame
    const SIZE = 560;
    const CENTER = SIZE / 2;
    // Matches the exact `inset-2 rotate-45 rounded-xl` steel border (344x344, halfSide=172, radius=12)
    const HALF = 172;
    const CR = 12;
    const STRAIGHT = (HALF - CR) * 2; // 320px per straight side
    const ARC_LEN = (Math.PI / 2) * CR; // quarter-circle per rounded corner
    const SIDE_TOTAL = STRAIGHT + ARC_LEN;
    const PERIMETER = SIDE_TOTAL * 4;
    const COS45 = Math.SQRT1_2;
    const SIN45 = Math.SQRT1_2;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Exact point on unrotated rounded square (starting at top-left corner center, which rotates +45° to TOP apex!)
    // Wait: rotating (-HALF, -HALF) by +45° gives x' = 0, y' = -HALF*sqrt(2) (EXACT 12 o'clock TOP apex!)
    function getPerimeterPoint(t: number) {
      const wrapped = ((t % 1) + 1) % 1;
      // Offset so t=0 starts dead-center on the TOP rounded apex (-HALF, -HALF) -> (0, -238)
      const dist = (wrapped * PERIMETER + ARC_LEN * 0.5) % PERIMETER;
      const side = Math.floor(dist / SIDE_TOTAL) % 4;
      const sDist = dist - side * SIDE_TOTAL;

      let ux = 0;
      let uy = 0;
      let utx = 0;
      let uty = 0;

      // 4 sides clockwise in unrotated coords starting at top-left arc -> top edge -> top-right arc -> right edge...
      if (sDist <= ARC_LEN) {
        // Quarter-circle corner arc
        const frac = sDist / ARC_LEN;
        const baseAngles = [Math.PI, -Math.PI / 2, 0, Math.PI / 2];
        const cxArr = [-(HALF - CR), HALF - CR, HALF - CR, -(HALF - CR)];
        const cyArr = [-(HALF - CR), -(HALF - CR), HALF - CR, HALF - CR];
        const ang = baseAngles[side] + frac * (Math.PI / 2);
        ux = cxArr[side] + Math.cos(ang) * CR;
        uy = cyArr[side] + Math.sin(ang) * CR;
        utx = -Math.sin(ang);
        uty = Math.cos(ang);
      } else {
        // Straight edge
        const frac = (sDist - ARC_LEN) / STRAIGHT;
        if (side === 0) {
          ux = -(HALF - CR) + frac * STRAIGHT;
          uy = -HALF;
          utx = 1;
          uty = 0;
        } else if (side === 1) {
          ux = HALF;
          uy = -(HALF - CR) + frac * STRAIGHT;
          utx = 0;
          uty = 1;
        } else if (side === 2) {
          ux = HALF - CR - frac * STRAIGHT;
          uy = HALF;
          utx = -1;
          uty = 0;
        } else {
          ux = -HALF;
          uy = HALF - CR - frac * STRAIGHT;
          utx = 0;
          uty = -1;
        }
      }

      // Rotate +45° clockwise around origin so (-HALF, -HALF) maps to exact TOP apex (0, -R)
      const x = CENTER + (ux * COS45 - uy * SIN45);
      const y = CENTER + (ux * SIN45 + uy * COS45);
      const tx = utx * COS45 - uty * SIN45;
      const ty = utx * SIN45 + uty * COS45;
      // Outward normal for clockwise traversal is (ty, -tx)
      const nx = ty;
      const ny = -tx;

      return { x, y, nx, ny, tx, ty };
    }

    const sparks: Spark[] = [];
    const trail: TrailPoint[] = [];
    const MAX_SPARKS = 52;
    const MAX_TRAIL = 150;
    const CYCLE_DURATION_MS = 7800; // Full 360° weld pass in ~7.8s

    let rafId = 0;
    let isVisible = true;
    let startTime = 0;
    let lastTime = 0;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && started && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    function spawnSparks(
      x: number,
      y: number,
      nx: number,
      ny: number,
      tx: number,
      ty: number,
      count: number
    ) {
      for (let i = 0; i < count; i++) {
        if (sparks.length >= MAX_SPARKS) break;
        // Spray outward + slightly backward against travel direction like a real welding torch
        const spread = (Math.random() - 0.5) * 1.5;
        const cos = Math.cos(spread);
        const sin = Math.sin(spread);
        const dirX = nx * 0.85 - tx * 0.45;
        const dirY = ny * 0.85 - ty * 0.45;
        const rx = dirX * cos - dirY * sin;
        const ry = dirX * sin + dirY * cos;
        const speed = 1.8 + Math.random() * 4.4;

        sparks.push({
          x: x + (Math.random() - 0.5) * 3,
          y: y + (Math.random() - 0.5) * 3,
          vx: rx * speed,
          vy: ry * speed - Math.random() * 1.2,
          life: 1,
          maxLife: 0.35 + Math.random() * 0.65,
          size: 1.1 + Math.random() * 1.6,
          hue: 32 + Math.random() * 22, // Warm gold to fiery orange
        });
      }
    }

    function tick(now: number) {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      if (!startTime) {
        startTime = now;
        lastTime = now;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const elapsed = now - startTime;
      const progress = (elapsed % CYCLE_DURATION_MS) / CYCLE_DURATION_MS;
      const pt = getPerimeterPoint(progress);

      // Push fresh molten weld bead sample
      trail.push({ x: pt.x, y: pt.y, heat: 1.0 });
      if (trail.length > MAX_TRAIL) {
        trail.shift();
      }

      // Cool down existing weld trail
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].heat -= dt * 0.24; // ~4.1s visible glowing-to-cooling weld trace
        if (trail[i].heat <= 0) {
          trail.splice(i, 1);
        }
      }

      // Emit realistic bursty welding sparks
      const burstChance = Math.random();
      const sparkCount = burstChance > 0.82 ? 4 : burstChance > 0.35 ? 2 : 1;
      spawnSparks(pt.x, pt.y, pt.nx, pt.ny, pt.tx, pt.ty, sparkCount);

      // Clear frame
      ctx!.clearRect(0, 0, SIZE, SIZE);
      ctx!.globalCompositeOperation = "lighter";

      // 1. Draw subtle cooled metallic weld seam + hot molten bead trail
      if (trail.length > 1) {
        ctx!.lineCap = "round";
        for (let i = 1; i < trail.length; i++) {
          const p0 = trail[i - 1];
          const p1 = trail[i];
          // Skip wrap-around jump between cycles if distance is huge
          if (Math.hypot(p1.x - p0.x, p1.y - p0.y) > 40) continue;

          const h = p1.heat;
          // Color cools from white-yellow -> bright amber -> crimson ember -> dark steel sheen
          let r = 255;
          let g = 240;
          let b = 200;
          if (h > 0.78) {
            // Molten white-gold
            r = 255;
            g = 235 + Math.round((h - 0.78) * 90);
            b = 150 + Math.round((h - 0.78) * 450);
          } else if (h > 0.42) {
            // Glowing orange-amber
            const k = (h - 0.42) / 0.36;
            r = 255;
            g = Math.round(95 + k * 140);
            b = Math.round(20 + k * 110);
          } else {
            // Cooling red ember -> metallic trace
            const k = h / 0.42;
            r = Math.round(180 + k * 75);
            g = Math.round(35 + k * 60);
            b = Math.round(45 - k * 25);
          }

          // Outer heat glow along the frame edge
          ctx!.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(h * 0.42).toFixed(3)})`;
          ctx!.lineWidth = 2.5 + h * 4.5;
          ctx!.beginPath();
          ctx!.moveTo(p0.x, p0.y);
          ctx!.lineTo(p1.x, p1.y);
          ctx!.stroke();

          // Sharp weld bead core
          ctx!.strokeStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(1, h * 0.95).toFixed(3)})`;
          ctx!.lineWidth = 1.2 + h * 1.8;
          ctx!.beginPath();
          ctx!.moveTo(p0.x, p0.y);
          ctx!.lineTo(p1.x, p1.y);
          ctx!.stroke();
        }
      }

      // 2. Update & render flying gravity-affected welding sparks
      const gravity = 8.4; // pixels/sec^2 feel (scaled by dt * 60)
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const prevX = s.x;
        const prevY = s.y;

        s.vy += gravity * dt;
        s.vx *= 0.985;
        s.x += s.vx * (dt * 60);
        s.y += s.vy * (dt * 60);
        s.life -= dt / s.maxLife;

        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        const alpha = Math.min(1, s.life * 1.25);
        const lightness = 55 + s.life * 40;

        // Velocity streak tail
        ctx!.strokeStyle = `hsla(${s.hue}, 100%, ${lightness}%, ${alpha.toFixed(3)})`;
        ctx!.lineWidth = s.size * s.life;
        ctx!.beginPath();
        ctx!.moveTo(prevX, prevY);
        ctx!.lineTo(s.x, s.y);
        ctx!.stroke();

        // Hot tip dot
        ctx!.fillStyle = `rgba(255, 250, 230, ${(alpha * 0.9).toFixed(3)})`;
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, s.size * 0.55 * s.life, 0, Math.PI * 2);
        ctx!.fill();
      }

      // 3. Intense Electric Welding Arc Flare at current torch head
      const flicker = 0.82 + Math.random() * 0.36;

      // Subtle cool electric-blue arc halo (real TIG/MIG arc flash)
      const blueHalo = ctx!.createRadialGradient(
        pt.x,
        pt.y,
        1,
        pt.x,
        pt.y,
        28 * flicker
      );
      blueHalo.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      blueHalo.addColorStop(0.22, "rgba(170, 225, 255, 0.72)");
      blueHalo.addColorStop(0.55, "rgba(255, 165, 55, 0.38)");
      blueHalo.addColorStop(1, "rgba(255, 100, 20, 0)");

      ctx!.fillStyle = blueHalo;
      ctx!.beginPath();
      ctx!.arc(pt.x, pt.y, 28 * flicker, 0, Math.PI * 2);
      ctx!.fill();

      // Tiny bright white core
      ctx!.fillStyle = "rgba(255, 255, 255, 0.98)";
      ctx!.beginPath();
      ctx!.arc(pt.x, pt.y, 3.2 * flicker, 0, Math.PI * 2);
      ctx!.fill();

      ctx!.globalCompositeOperation = "source-over";
      rafId = requestAnimationFrame(tick);
    }

    // Defer start until after initial LCP paint & hydration settle
    const timer = window.setTimeout(() => {
      started = true;
      if (isVisible) {
        rafId = requestAnimationFrame(tick);
      }
    }, 550);

    const onVisibilityChange = () => {
      if (!document.hidden && isVisible && started && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[560px] w-[560px] z-20"
    />
  );
}
