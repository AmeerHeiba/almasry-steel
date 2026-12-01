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

interface SeamNode {
  x: number;
  y: number;
  heat: number; // 1.0 = white-hot molten -> cools slowly into a persistent metallic weld bead
  seamAlpha: number; // stays visible (up to 0.78) as a welded metallic bead after cooling
  ripple: number; // subtle TIG/MIG weld-bead texture variation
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

    if (
      window.innerWidth < 1024 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const SIZE = 560;
    const CENTER = SIZE / 2;
    // Matches exact `inset-2 rotate-45 rounded-xl` steel border (344x344, half=172, radius=12)
    const HALF = 172;
    const CR = 12;
    const STRAIGHT = (HALF - CR) * 2;
    const ARC_LEN = (Math.PI / 2) * CR;
    const SIDE_TOTAL = STRAIGHT + ARC_LEN;
    const PERIMETER = SIDE_TOTAL * 4;
    const COS45 = Math.SQRT1_2;
    const SIN45 = Math.SQRT1_2;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    function getPerimeterPoint(t: number) {
      const wrapped = ((t % 1) + 1) % 1;
      // Starts dead-center on TOP rounded apex (12 o'clock)
      const dist = (wrapped * PERIMETER + ARC_LEN * 0.5) % PERIMETER;
      const side = Math.floor(dist / SIDE_TOTAL) % 4;
      const sDist = dist - side * SIDE_TOTAL;

      let ux = 0;
      let uy = 0;
      let utx = 0;
      let uty = 0;

      if (sDist <= ARC_LEN) {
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

      const x = CENTER + (ux * COS45 - uy * SIN45);
      const y = CENTER + (ux * SIN45 + uy * COS45);
      const tx = utx * COS45 - uty * SIN45;
      const ty = utx * SIN45 + uty * COS45;
      const nx = ty;
      const ny = -tx;

      return { x, y, nx, ny, tx, ty };
    }

    // Pre-sample fixed ring of 240 perimeter nodes so the welded seam stays persistent & zero-allocation!
    const SEAM_SLOTS = 240;
    const seam: SeamNode[] = Array.from({ length: SEAM_SLOTS }, (_, i) => {
      const p = getPerimeterPoint(i / SEAM_SLOTS);
      return {
        x: p.x,
        y: p.y,
        heat: 0,
        seamAlpha: 0,
        ripple: 0.75 + 0.25 * Math.sin(i * 1.9), // subtle stacked-dimes TIG weld ripple
      };
    });

    const sparks: Spark[] = [];
    const MAX_SPARKS = 48;
    const CYCLE_DURATION_MS = 14500; // Deliberate, realistic ~14.5s per full 360° weld pass

    let rafId = 0;
    let isVisible = true;
    let startTime = 0;
    let lastTime = 0;
    let lastSlot = -1;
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
        const spread = (Math.random() - 0.5) * 1.55;
        const cos = Math.cos(spread);
        const sin = Math.sin(spread);
        const dirX = nx * 0.85 - tx * 0.45;
        const dirY = ny * 0.85 - ty * 0.45;
        const rx = dirX * cos - dirY * sin;
        const ry = dirX * sin + dirY * cos;
        const speed = 1.6 + Math.random() * 4.0;

        sparks.push({
          x: x + (Math.random() - 0.5) * 3,
          y: y + (Math.random() - 0.5) * 3,
          vx: rx * speed,
          vy: ry * speed - Math.random() * 1.1,
          life: 1,
          maxLife: 0.42 + Math.random() * 0.68,
          size: 1.05 + Math.random() * 1.55,
          hue: 32 + Math.random() * 22,
        });
      }
    }

    function heatSlot(idx: number) {
      const node = seam[((idx % SEAM_SLOTS) + SEAM_SLOTS) % SEAM_SLOTS];
      node.heat = 1.0;
      node.seamAlpha = 0.85; // Leaves a strong persistent welded bead behind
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
      const currentSlot = Math.floor(progress * SEAM_SLOTS) % SEAM_SLOTS;

      // Fill any skipped slots smoothly so no gaps ever appear in the weld seam
      if (lastSlot === -1) {
        heatSlot(currentSlot);
      } else {
        let step = lastSlot;
        let guard = 0;
        while (step !== currentSlot && guard < 12) {
          step = (step + 1) % SEAM_SLOTS;
          heatSlot(step);
          guard++;
        }
        heatSlot(currentSlot);
      }
      lastSlot = currentSlot;

      // Slowly cool glowing heat (~9s glow) while keeping cooled metallic weld seam persistent (~28s fade!)
      for (let i = 0; i < SEAM_SLOTS; i++) {
        const node = seam[i];
        if (node.heat > 0) {
          node.heat = Math.max(0, node.heat - dt * 0.11);
        }
        if (node.seamAlpha > 0) {
          // Very slow fade so the welded trace stays clearly visible around almost the entire frame
          node.seamAlpha = Math.max(0.28, node.seamAlpha - dt * 0.025);
        }
      }

      // Emit realistic bursty sparks at a slightly calmer pace to match the slower torch
      const burst = Math.random();
      const sparkCount = burst > 0.85 ? 3 : burst > 0.42 ? 2 : burst > 0.15 ? 1 : 0;
      if (sparkCount > 0) {
        spawnSparks(pt.x, pt.y, pt.nx, pt.ny, pt.tx, pt.ty, sparkCount);
      }

      ctx!.clearRect(0, 0, SIZE, SIZE);

      // 1. Draw persistent cooled metallic weld seam (normal blend so it looks like real welded steel on the frame)
      ctx!.lineCap = "round";
      for (let i = 0; i < SEAM_SLOTS; i++) {
        const p0 = seam[i];
        const p1 = seam[(i + 1) % SEAM_SLOTS];
        if (p0.seamAlpha <= 0.01 || p1.seamAlpha <= 0.01) continue;

        // Heat-affected zone (HAZ) subtle steel-blue/bronze metallic tint
        const sa = Math.min(p0.seamAlpha, p1.seamAlpha);
        ctx!.strokeStyle = `rgba(185, 212, 236, ${(sa * 0.36 * p1.ripple).toFixed(3)})`;
        ctx!.lineWidth = 4.2;
        ctx!.beginPath();
        ctx!.moveTo(p0.x, p0.y);
        ctx!.lineTo(p1.x, p1.y);
        ctx!.stroke();

        // Crisp raised metallic weld bead ridge (silver-warm steel)
        ctx!.strokeStyle = `rgba(235, 224, 206, ${(sa * 0.72 * p1.ripple).toFixed(3)})`;
        ctx!.lineWidth = 2.1;
        ctx!.beginPath();
        ctx!.moveTo(p0.x, p0.y);
        ctx!.lineTo(p1.x, p1.y);
        ctx!.stroke();
      }

      // 2. Additive glowing molten heat + flying sparks + welding arc head
      ctx!.globalCompositeOperation = "lighter";

      for (let i = 0; i < SEAM_SLOTS; i++) {
        const p0 = seam[i];
        const p1 = seam[(i + 1) % SEAM_SLOTS];
        const h = Math.min(p0.heat, p1.heat);
        if (h <= 0.01) continue;

        let r = 255;
        let g = 235;
        let b = 180;
        if (h > 0.75) {
          r = 255;
          g = 230 + Math.round((h - 0.75) * 100);
          b = 140 + Math.round((h - 0.75) * 440);
        } else if (h > 0.35) {
          const k = (h - 0.35) / 0.4;
          r = 255;
          g = Math.round(85 + k * 145);
          b = Math.round(15 + k * 115);
        } else {
          const k = h / 0.35;
          r = Math.round(165 + k * 90);
          g = Math.round(28 + k * 57);
          b = Math.round(20 - k * 5);
        }

        // Soft molten heat aura along the welded steel
        ctx!.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(h * 0.44).toFixed(3)})`;
        ctx!.lineWidth = 3.0 + h * 4.5;
        ctx!.beginPath();
        ctx!.moveTo(p0.x, p0.y);
        ctx!.lineTo(p1.x, p1.y);
        ctx!.stroke();

        // Glowing hot weld bead core
        ctx!.strokeStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(1, h * 0.95).toFixed(3)})`;
        ctx!.lineWidth = 1.4 + h * 1.8;
        ctx!.beginPath();
        ctx!.moveTo(p0.x, p0.y);
        ctx!.lineTo(p1.x, p1.y);
        ctx!.stroke();
      }

      // 3. Flying gravity-affected welding sparks
      const gravity = 8.2;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const prevX = s.x;
        const prevY = s.y;

        s.vy += gravity * dt;
        s.vx *= 0.986;
        s.x += s.vx * (dt * 60);
        s.y += s.vy * (dt * 60);
        s.life -= dt / s.maxLife;

        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        const alpha = Math.min(1, s.life * 1.25);
        const lightness = 55 + s.life * 40;

        ctx!.strokeStyle = `hsla(${s.hue}, 100%, ${lightness}%, ${alpha.toFixed(3)})`;
        ctx!.lineWidth = s.size * s.life;
        ctx!.beginPath();
        ctx!.moveTo(prevX, prevY);
        ctx!.lineTo(s.x, s.y);
        ctx!.stroke();

        ctx!.fillStyle = `rgba(255, 250, 230, ${(alpha * 0.9).toFixed(3)})`;
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, s.size * 0.55 * s.life, 0, Math.PI * 2);
        ctx!.fill();
      }

      // 4. Electric Welding Arc Head (pulsing white core + electric-blue TIG halo)
      const flicker = 0.84 + Math.random() * 0.32;
      const halo = ctx!.createRadialGradient(
        pt.x,
        pt.y,
        1,
        pt.x,
        pt.y,
        28 * flicker
      );
      halo.addColorStop(0, "rgba(255, 255, 255, 0.96)");
      halo.addColorStop(0.22, "rgba(170, 225, 255, 0.72)");
      halo.addColorStop(0.55, "rgba(255, 165, 55, 0.40)");
      halo.addColorStop(1, "rgba(255, 100, 20, 0)");

      ctx!.fillStyle = halo;
      ctx!.beginPath();
      ctx!.arc(pt.x, pt.y, 28 * flicker, 0, Math.PI * 2);
      ctx!.fill();

      ctx!.fillStyle = "rgba(255, 255, 255, 0.98)";
      ctx!.beginPath();
      ctx!.arc(pt.x, pt.y, 3.2 * flicker, 0, Math.PI * 2);
      ctx!.fill();

      ctx!.globalCompositeOperation = "source-over";
      rafId = requestAnimationFrame(tick);
    }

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
