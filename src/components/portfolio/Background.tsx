"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
  opacity: number;
  colorIndex: number;
  layer: 0 | 1 | 2; // 0 = far, 1 = mid, 2 = near
  offsetX: number;
  offsetY: number;
}

const STAR_COUNT = 580;
const MAX_DEPTH = 1350;
const FOV = 440;
const SCATTER_RADIUS = 220;
const SCATTER_STRENGTH = 68;

// Layered parallax multipliers for left/right & up/down mouse feel
const LAYER_PARALLAX = [0.35, 0.9, 1.75] as const;

// Dark mode: crisp starlight white + cosmic/neon accents
const DARK_PALETTE = [
  "235, 242, 255", // starlight white (~58%)
  "0, 255, 153",   // neon mint
  "56, 189, 248",  // electric cyan
  "167, 139, 250", // soft violet
  "251, 191, 36",  // warm gold
  "251, 113, 133", // soft rose
];

// Light mode: slate + deeper jewel accents
const LIGHT_PALETTE = [
  "15, 23, 42",
  "5, 150, 105",
  "2, 132, 199",
  "124, 58, 237",
  "217, 119, 6",
  "225, 29, 72",
];

function pickColorIndex(): number {
  const r = Math.random();
  if (r < 0.58) return 0;
  if (r < 0.73) return 1;
  if (r < 0.83) return 2;
  if (r < 0.91) return 3;
  if (r < 0.96) return 4;
  return 5;
}

function layerFromZ(z: number): 0 | 1 | 2 {
  if (z > 880) return 0;
  if (z > 400) return 1;
  return 2;
}

export default function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    let isDark = document.documentElement.classList.contains("dark");
    const syncThemeColors = () => {
      isDark = document.documentElement.classList.contains("dark");
    };
    syncThemeColors();

    const createStar = (): Star => {
      const spread = Math.max(width, height) * 1.55;
      // Distribute across 3 distinct depth bands for immediate layered feel
      const bandRoll = Math.random();
      let z: number;
      let layer: 0 | 1 | 2;
      if (bandRoll < 0.45) {
        z = 880 + Math.random() * (MAX_DEPTH - 880);
        layer = 0;
      } else if (bandRoll < 0.82) {
        z = 400 + Math.random() * 480;
        layer = 1;
      } else {
        z = 45 + Math.random() * 355;
        layer = 2;
      }

      return {
        x: (Math.random() - 0.5) * spread * 2,
        y: (Math.random() - 0.5) * spread * 2,
        z,
        size: 1.2 + Math.random() * 1.65,
        opacity: 0.48 + Math.random() * 0.52,
        colorIndex: pickColorIndex(),
        layer,
        offsetX: 0,
        offsetY: 0,
      };
    };

    const stars: Star[] = Array.from({ length: STAR_COUNT }, createStar);

    // Smooth scroll & cursor state (stays completely still when idle)
    let lastScrollY = window.scrollY;
    let targetVelocity = 0;
    let currentVelocity = 0;

    let targetNormX = 0;
    let targetNormY = 0;
    let currentNormX = 0;
    let currentNormY = 0;
    let mousePxX = -9999;
    let mousePxY = -9999;
    let hasMouse = false;

    let rafId = 0;
    let isRunning = false;
    let lastTime = performance.now();

    const wake = () => {
      if (!isRunning && !reducedMotion) {
        isRunning = true;
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
      }
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      if (delta === 0) return;
      targetVelocity = Math.max(-48, Math.min(48, targetVelocity + delta * 0.26));
      wake();
    };

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY === 0) return;
      const atTop = window.scrollY <= 0 && e.deltaY < 0;
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1 &&
        e.deltaY > 0;
      if (atTop || atBottom) {
        targetVelocity = Math.max(-48, Math.min(48, targetVelocity + e.deltaY * 0.08));
        wake();
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      hasMouse = true;
      mousePxX = e.clientX;
      mousePxY = e.clientY;
      targetNormX = (e.clientX / width - 0.5) * 2;
      targetNormY = (e.clientY / height - 0.5) * 2;
      wake();
    };

    const onMouseLeave = () => {
      hasMouse = false;
      targetNormX = 0;
      targetNormY = 0;
      wake();
    };

    const drawFrame = (dtScale: number) => {
      ctx.clearRect(0, 0, width, height);

      const cursorEase = 1 - Math.pow(0.91, dtScale);
      const dxNorm = targetNormX - currentNormX;
      const dyNorm = targetNormY - currentNormY;
      currentNormX += dxNorm * cursorEase;
      currentNormY += dyNorm * cursorEase;

      const velEase = 1 - Math.pow(0.86, dtScale);
      currentVelocity += (targetVelocity - currentVelocity) * velEase;
      targetVelocity *= Math.pow(0.89, dtScale);

      if (Math.abs(targetVelocity) < 0.01) targetVelocity = 0;
      if (Math.abs(currentVelocity) < 0.01) currentVelocity = 0;

      const baseShiftX = currentNormX * (width * 0.075);
      const baseShiftY = currentNormY * (height * 0.075);

      const speed = reducedMotion ? 0 : currentVelocity * dtScale;
      const spread = Math.max(width, height) * 1.55;
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
      const scatterEase = 1 - Math.pow(0.86, dtScale);

      let anyOffsetActive = false;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        if (speed !== 0) {
          star.z -= speed;

          if (star.z <= 1) {
            star.z = MAX_DEPTH;
            star.x = (Math.random() - 0.5) * spread * 2;
            star.y = (Math.random() - 0.5) * spread * 2;
            star.offsetX = 0;
            star.offsetY = 0;
            star.layer = 0;
            continue;
          } else if (star.z > MAX_DEPTH) {
            star.z = 2;
            star.x = (Math.random() - 0.5) * spread * 2;
            star.y = (Math.random() - 0.5) * spread * 2;
            star.offsetX = 0;
            star.offsetY = 0;
            star.layer = 2;
            continue;
          }

          star.layer = layerFromZ(star.z);
        }

        // Layered parallax center: near layer shifts much more than far layer on left/right/up/down
        const parallax = LAYER_PARALLAX[star.layer];
        const cx = width * 0.5 - baseShiftX * parallax;
        const cy = height * 0.5 - baseShiftY * parallax;

        const scale = FOV / star.z;
        const baseX = cx + star.x * scale;
        const baseY = cy + star.y * scale;

        // Smooth mouse scatter/dispersion around cursor
        let targetOffX = 0;
        let targetOffY = 0;
        if (hasMouse && !reducedMotion) {
          const dx = baseX - mousePxX;
          const dy = baseY - mousePxY;
          const distSq = dx * dx + dy * dy;
          if (distSq < SCATTER_RADIUS * SCATTER_RADIUS && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / SCATTER_RADIUS;
            const force = falloff * falloff * SCATTER_STRENGTH * (0.65 + parallax * 0.45);
            targetOffX = (dx / dist) * force;
            targetOffY = (dy / dist) * force;
          }
        }

        star.offsetX += (targetOffX - star.offsetX) * scatterEase;
        star.offsetY += (targetOffY - star.offsetY) * scatterEase;

        if (Math.abs(star.offsetX) > 0.05 || Math.abs(star.offsetY) > 0.05) {
          anyOffsetActive = true;
        } else {
          star.offsetX = 0;
          star.offsetY = 0;
        }

        const sx = baseX + star.offsetX;
        const sy = baseY + star.offsetY;

        if (sx < -45 || sx > width + 45 || sy < -45 || sy > height + 45) {
          continue;
        }

        // Slightly larger 3D perspective sizing
        const radius = Math.min(9.5, Math.max(0.6, star.size * (FOV / (star.z + 85)) * 1.2));

        const farFade = Math.min(1, (MAX_DEPTH - star.z) / 220);
        const nearFade = star.z < 45 ? star.z / 45 : 1;
        const depthBrightness = 0.3 + (1 - star.z / MAX_DEPTH) * 0.7;
        const alpha =
          Math.min(0.95, star.opacity * depthBrightness * farFade * nearFade) *
          (isDark ? 1 : 0.72);

        const color = palette[star.colorIndex];

        // Natural soft lens bloom only on very close foreground stars
        if (star.z < 210) {
          const nearness = 1 - star.z / 210;
          const outerRadius = radius * (1.3 + nearness * 1.35);
          const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, outerRadius);
          grad.addColorStop(0, `rgba(${color}, ${alpha})`);
          grad.addColorStop(0.45, `rgba(${color}, ${alpha * 0.55})`);
          grad.addColorStop(1, `rgba(${color}, 0)`);

          ctx.beginPath();
          ctx.arc(sx, sy, outerRadius, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${color}, ${alpha})`;
          ctx.fill();
        }
      }

      const cursorSettled = Math.abs(dxNorm) < 0.001 && Math.abs(dyNorm) < 0.001;
      return currentVelocity !== 0 || targetVelocity !== 0 || !cursorSettled || anyOffsetActive;
    };

    const render = (now: number) => {
      const elapsed = Math.min(48, Math.max(1, now - lastTime));
      lastTime = now;
      const dtScale = elapsed / 16.667;

      const needsMoreFrames = drawFrame(dtScale);
      if (needsMoreFrames && !reducedMotion) {
        rafId = requestAnimationFrame(render);
      } else {
        isRunning = false;
      }
    };

    drawFrame(1);

    const themeObserver = new MutationObserver(() => {
      syncThemeColors();
      drawFrame(1);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const onResize = () => {
      resize();
      drawFrame(1);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 -z-50 h-full w-full pointer-events-none"
      style={{ backgroundColor: "var(--background)" }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Subtle radial vignette for content legibility */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at center, transparent 45%, var(--background) 100%)",
          opacity: 0.45,
        }}
      />
    </div>
  );
}
