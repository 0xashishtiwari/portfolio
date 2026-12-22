"use client";

import { useEffect, useRef } from "react";
import { LAND_ROWS } from "./world-land";

/* Classic 4×4 Bayer ordered-dither threshold matrix (values 0–15). */
const BAYER_4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/** Deterministic per-cell hash — no Math.random anywhere. */
function cellHash(col: number, row: number) {
  let h = (col * 374761393 + row * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

/** Is the 1° mask cell at (col, row) land? Rows run lat 84.5°N → -59.5°. */
function isLandAt(col: number, row: number) {
  if (row < 0 || row >= LAND_ROWS.length) return false;
  for (const [start, end] of LAND_ROWS[row]) {
    if (col < start) return false;
    if (col <= end) return true;
  }
  return false;
}

type Palette = {
  bandBlack: string;
  bandNavy: string;
  land: [string, string, string, string];
  orange: string[];
  coral: string;
};

const LIGHT: Palette = {
  bandBlack: "#0b1220",
  bandNavy: "#1a3350",
  land: ["#2456a6", "#2f6fb4", "#5b93cc", "#9dc0e2"],
  orange: ["#e06a2c", "#d95f26", "#e8873a"],
  coral: "#da4a38",
};

const DARK: Palette = {
  bandBlack: "#e6edf7",
  bandNavy: "#b9cfe8",
  land: ["#7aa7d9", "#5b93cc", "#4a86c5", "#8fb8e8"],
  orange: ["#e06a2c", "#d95f26", "#e8873a"],
  coral: "#e05a44",
};

type Cell = {
  x: number; // centre px
  y: number;
  color: string;
  phase: number; // 0–1 per-cell animation phase
  warm: boolean; // orange/coral cells shimmer a touch stronger
  damp: number; // 1 normally, lower in the top checker/band rows
};

/**
 * Bayer ordered-dither world map with small square pixels.
 * Pixel positions are fixed on a regular grid (land mask + Bayer density);
 * only each square's size/brightness fluctuates — a slow horizontal ripple
 * plus rare per-cell flicker pulses. Static single frame under
 * prefers-reduced-motion; rendering pauses while off-screen.
 */
export default function DottedWorldMap({
  className,
}: {
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let cells: Cell[] = [];
    let isDark = document.documentElement.classList.contains("dark");
    let raf = 0;
    let running = true;
    let visible = true;

    const buildCells = () => {
      if (!width || !height) return;
      const palette = isDark ? DARK : LIGHT;

      const virtualW = Math.max(width, width < 640 ? 640 : 720);
      const scale = virtualW / 360; // px per degree
      const offsetX = (width - virtualW) / 2;
      const cell = width < 480 ? 3.5 : 4; // small retro pixel pitch
      const cols = Math.floor(width / cell);
      const rows = Math.ceil(height / cell);
      const next: Cell[] = [];

      const landAtCell = (cx: number, cy: number) => {
        const x = cx * cell + cell / 2;
        const y = cy * cell + cell / 2;
        const lat = 84.5 - y / scale;
        const lon = (x - offsetX) / scale - 180;
        const col = Math.floor(lon + 180);
        const row = Math.round(84.5 - lat);
        return { land: isLandAt(col, row), lat, col, row };
      };

      for (let cy = 0; cy < rows; cy++) {
        const v = cy / Math.max(1, rows);

        let oceanDensity: number;
        if (cy < 2) oceanDensity = 0;
        else if (cy < 5) oceanDensity = 0.92;
        else if (cy < 9) oceanDensity = 0.58 * (1 - (cy - 5) / 4);
        else oceanDensity = 0;

        const landDensity = Math.max(0.12, Math.min(1, 1.08 - v * 1.0));

        for (let cx = 0; cx < cols; cx++) {
          const px = cx * cell + cell / 2;
          const py = cy * cell + cell / 2;

          // Top strip: perfect alternating black/white checkerboard
          if (cy < 2) {
            if ((cx + cy) % 2 === 0) {
              next.push({
                x: px,
                y: py,
                color: palette.bandBlack,
                phase: cellHash(cx, cy),
                warm: false,
                damp: 0.25,
              });
            }
            continue;
          }

          const { land, lat, col, row } = landAtCell(cx, cy);

          let density = land ? landDensity : oceanDensity;
          if (!land && oceanDensity === 0 && v < 0.55) {
            const nearLand =
              isLandAt(col - 3, row) ||
              isLandAt(col + 3, row) ||
              isLandAt(col, row - 3) ||
              isLandAt(col, row + 3);
            if (nearLand) density = 0.16 * (1 - v * 1.2);
          }
          if (density <= 0) continue;

          const bayer = (BAYER_4[cy % 4][cx % 4] + 0.5) / 16;
          const hash = cellHash(col, row);
          if (bayer + (hash - 0.5) * 0.05 >= density) continue;

          let color: string;
          let warm = false;
          if (cy < 5) {
            color = palette.bandNavy;
          } else if (land) {
            const south = Math.pow(
              Math.max(0, Math.min(1, (-lat - 6) / 40)),
              1.5
            );
            if (hash < south * 0.45) {
              warm = true;
              color =
                lat < -38 && hash > 0.24
                  ? palette.coral
                  : palette.orange[Math.floor(hash * 97) % 3];
            } else {
              const zone = v < 0.32 ? 0 : v < 0.55 ? 1 : v < 0.75 ? 2 : 3;
              color = palette.land[zone];
            }
          } else {
            color = palette.land[1];
          }

          next.push({
            x: px,
            y: py,
            color,
            phase: hash,
            warm,
            damp: cy < 5 ? 0.35 : 1,
          });
        }
      }
      cells = next;
    };

    const draw = (t: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      const time = t * 0.001;
      const cell = width < 480 ? 3.5 : 4;
      const base = cell - 0.9;

      // Batch by colour + quantised alpha bucket → one fill per bucket.
      const buckets = new Map<string, Path2D>();
      const bucketAlpha = new Map<string, number>();

      for (const c of cells) {
        let size = base;
        let alpha = 0.92;
        if (!reduced) {
          // Slow ripple travelling horizontally across the map
          const ripple =
            Math.sin(c.x * 0.02 - time * 1.25 + c.y * 0.004) * c.damp;
          // Rare per-cell flicker pulse (deterministic phase per cell)
          const pulse = Math.pow(
            Math.max(0, Math.sin(time * 1.6 + c.phase * Math.PI * 2)),
            10
          );
          const flick = pulse * (c.warm ? 0.5 : 0.32) * c.damp;
          size = Math.max(1.1, base * (0.82 + ripple * 0.2 + flick));
          alpha = Math.min(1, 0.72 + ripple * 0.14 + flick * 0.5);
        }
        const bucket = Math.round(alpha * 5) / 5;
        const key = `${c.color}|${bucket}`;
        let path = buckets.get(key);
        if (!path) {
          path = new Path2D();
          buckets.set(key, path);
          bucketAlpha.set(key, bucket);
        }
        path.rect(c.x - size / 2, c.y - size / 2, size, size);
      }

      for (const [key, path] of buckets) {
        ctx.fillStyle = key.slice(0, key.indexOf("|"));
        ctx.globalAlpha = bucketAlpha.get(key) ?? 1;
        ctx.fill(path);
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      if (running && visible) draw(t);
      raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.round(rect.width);
      height = Math.round(rect.height);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildCells();
      if (reduced) draw(0);
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas.parentElement ?? canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    if (!reduced) raf = requestAnimationFrame(loop);

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      buildCells();
      if (reduced) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      io.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden
      className={className}
      style={{
        maskImage: "linear-gradient(to bottom, black 55%, transparent 97%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, black 55%, transparent 97%)",
      }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
