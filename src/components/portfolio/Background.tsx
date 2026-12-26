"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  prevZ: number;
  size: number;
  opacity: number;
  isAccent: boolean;
}

const STAR_COUNT = 420;
const MAX_DEPTH = 1200;
const FOV = 380;
const BASE_DRIFT = 0.35;
const REPEL_RADIUS = 170;
const REPEL_STRENGTH = 42;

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

    // Read theme colors from CSS custom properties so light/dark mode works seamlessly
    let starRgb = "255, 255, 255";
    let accentRgb = "139, 92, 246";
    let isDark = document.documentElement.classList.contains("dark");

    const parseHexToRgb = (hex: string): string | null => {
      const clean = hex.trim().replace("#", "");
      if (clean.length === 3) {
        const r = parseInt(clean[0] + clean[0], 16);
        const g = parseInt(clean[1] + clean[1], 16);
        const b = parseInt(clean[2] + clean[2], 16);
        return `${r}, ${g}, ${b}`;
      }
      if (clean.length === 6) {
        const r = parseInt(clean.slice(0, 2), 16);
        const g = parseInt(clean.slice(2, 4), 16);
        const b = parseInt(clean.slice(4, 6), 16);
        return `${r}, ${g}, ${b}`;
      }
      return null;
    };

    const syncThemeColors = () => {
      isDark = document.documentElement.classList.contains("dark");
      const styles = getComputedStyle(document.documentElement);
      const fg = styles.getPropertyValue("--foreground");
      const accent = styles.getPropertyValue("--accent");
      starRgb = parseHexToRgb(fg) ?? (isDark ? "255, 255, 255" : "15, 23, 42");
      accentRgb = parseHexToRgb(accent) ?? "139, 92, 246";
    };

    syncThemeColors();

    const themeObserver = new MutationObserver(syncThemeColors);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // Initialize stars in 3D space
    const createStar = (randomZ = true): Star => {
      const spread = Math.max(width, height) * 1.4;
      const z = randomZ ? Math.random() * MAX_DEPTH + 1 : MAX_DEPTH;
      return {
        x: (Math.random() - 0.5) * spread * 2,
        y: (Math.random() - 0.5) * spread * 2,
        z,
        prevZ: z,
        size: 0.8 + Math.random() * 1.6,
        opacity: 0.45 + Math.random() * 0.55,
        isAccent: Math.random() < 0.18,
      };
    };

    const stars: Star[] = Array.from({ length: STAR_COUNT }, () => createStar(true));

    // Scroll & cursor state
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    // Normalized cursor [-1, 1] and pixel position
    let targetNormX = 0;
    let targetNormY = 0;
    let currentNormX = 0;
    let currentNormY = 0;
    let mousePxX = -9999;
    let mousePxY = -9999;
    let hasMouse = false;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      // Scroll down (delta > 0) -> move stars toward screen (+velocity)
      // Scroll up (delta < 0) -> move stars backward (-velocity)
      scrollVelocity = Math.max(-45, Math.min(45, scrollVelocity + delta * 0.28));
    };

    const onWheel = (e: WheelEvent) => {
      // Immediate response even when at page bounds
      scrollVelocity = Math.max(-45, Math.min(45, scrollVelocity + e.deltaY * 0.08));
    };

    const onMouseMove = (e: MouseEvent) => {
      hasMouse = true;
      mousePxX = e.clientX;
      mousePxY = e.clientY;
      targetNormX = (e.clientX / width - 0.5) * 2;
      targetNormY = (e.clientY / height - 0.5) * 2;
    };

    const onMouseLeave = () => {
      hasMouse = false;
      targetNormX = 0;
      targetNormY = 0;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth cursor interpolation
      currentNormX += (targetNormX - currentNormX) * 0.07;
      currentNormY += (targetNormY - currentNormY) * 0.07;

      // Vanishing point repels / shifts opposite to cursor movement
      const cx = width * 0.5 - currentNormX * (width * 0.12);
      const cy = height * 0.5 - currentNormY * (height * 0.12);

      // Combine gentle ambient drift with scroll inertia
      const speed = reducedMotion ? 0 : BASE_DRIFT + scrollVelocity;
      scrollVelocity *= 0.91;
      if (Math.abs(scrollVelocity) < 0.01) scrollVelocity = 0;

      const spread = Math.max(width, height) * 1.4;

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.prevZ = star.z;
        star.z -= speed;

        // Subtle lateral repulsion drift when cursor moves left/right
        if (!reducedMotion) {
          star.x -= currentNormX * 0.9;
          star.y -= currentNormY * 0.9;
          if (star.x < -spread) star.x += spread * 2;
          else if (star.x > spread) star.x -= spread * 2;
          if (star.y < -spread) star.y += spread * 2;
          else if (star.y > spread) star.y -= spread * 2;
        }

        // Recycle stars passing behind camera (scroll down) or beyond far plane (scroll up)
        if (star.z <= 1) {
          star.z = MAX_DEPTH;
          star.prevZ = MAX_DEPTH;
          star.x = (Math.random() - 0.5) * spread * 2;
          star.y = (Math.random() - 0.5) * spread * 2;
          continue;
        } else if (star.z > MAX_DEPTH) {
          star.z = 2;
          star.prevZ = 2;
          star.x = (Math.random() - 0.5) * spread * 2;
          star.y = (Math.random() - 0.5) * spread * 2;
          continue;
        }

        // Perspective projection
        const scale = FOV / star.z;
        let sx = cx + star.x * scale;
        let sy = cy + star.y * scale;

        // Local cursor repulsion on screen space
        if (hasMouse && !reducedMotion) {
          const dx = sx - mousePxX;
          const dy = sy - mousePxY;
          const distSq = dx * dx + dy * dy;
          if (distSq < REPEL_RADIUS * REPEL_RADIUS && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH;
            sx += (dx / dist) * force;
            sy += (dy / dist) * force;
          }
        }

        // Skip off-screen stars
        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) {
          continue;
        }

        const depthFactor = 1 - star.z / MAX_DEPTH;
        const radius = Math.max(0.4, star.size * (0.35 + depthFactor * 1.45));
        const alpha = Math.min(1, star.opacity * (0.2 + depthFactor * 0.9)) * (isDark ? 0.9 : 0.55);
        const color = star.isAccent ? accentRgb : starRgb;

        // Draw motion streak when scrolling fast
        if (Math.abs(speed) > 2.2) {
          const prevScale = FOV / Math.max(1, star.prevZ);
          const px = cx + star.x * prevScale;
          const py = cy + star.y * prevScale;

          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = `rgba(${color}, ${alpha * 0.65})`;
          ctx.lineWidth = radius * 1.1;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        // Draw star point
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${alpha})`;
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 -z-50 h-full w-full pointer-events-none transition-colors duration-500 ease-in-out"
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
