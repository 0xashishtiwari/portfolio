"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, Sparkles } from "lucide-react";
import { DATA } from "@/data/resume";
import { LAND_ROWS } from "./world-land";

/* ── deterministic hash (no Math.random anywhere) ─────────────────── */
function hash2(x: number, y: number) {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

const BAYER_4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/** Is the 1° mask cell at (col,row) land? Row 0 = lat 84.5°N, 1° steps. */
function isLandAt(col: number, row: number) {
  if (row < 0 || row >= LAND_ROWS.length) return false;
  for (const [start, end] of LAND_ROWS[row]) {
    if (col < start) return false;
    if (col <= end) return true;
  }
  return false;
}

type RGB = [number, number, number];

/** shade 1 → stops[0] … shade 0 → stops[3] */
function ramp(shade: number, stops: RGB[]): string {
  const t = Math.max(0, Math.min(1, shade));
  const seg = Math.min(2, Math.floor((1 - t) * 3));
  const f = (1 - t) * 3 - seg;
  const a = stops[seg];
  const b = stops[seg + 1];
  const r = Math.round(a[0] + (b[0] - a[0]) * f);
  const g = Math.round(a[1] + (b[1] - a[1]) * f);
  const bl = Math.round(a[2] + (b[2] - a[2]) * f);
  return `rgb(${r},${g},${bl})`;
}

const OCEAN_LIGHT: RGB[] = [
  [222, 240, 252],
  [168, 208, 240],
  [111, 170, 222],
  [63, 116, 179],
];
const OCEAN_DARK: RGB[] = [
  [150, 195, 235],
  [96, 155, 215],
  [47, 111, 180],
  [24, 52, 92],
];
const LAND_LIGHT: RGB[] = [
  [58, 110, 190],
  [36, 82, 160],
  [24, 62, 130],
  [16, 44, 92],
];
const LAND_DARK: RGB[] = [
  [110, 165, 225],
  [74, 130, 196],
  [40, 84, 145],
  [90, 135, 190],
];

type GlobeCell = {
  x: number;
  y: number;
  row: number;
  lonRel: number;
  landColor: string;
  oceanColor: string;
  landDensity: number;
  oceanDensity: number;
  threshold: number;
};

let tudumCtx: AudioContext | null = null;

/** Synthesised "tudum": two low thumps (tu, then a deeper dum) with a
 *  short noise impact on each. Created lazily on the click itself, which
 *  satisfies autoplay policies; failures just leave the wobble silent. */
function playTudum() {
  try {
    tudumCtx ??= new AudioContext();
    const ctx = tudumCtx;
    if (ctx.state === "suspended") void ctx.resume();

    const master = ctx.createGain();
    master.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp);
    comp.connect(ctx.destination);

    const thump = (start: number, from: number, to: number, peak: number, dur: number) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(from, start);
      osc.frequency.exponentialRampToValueAtTime(to, start + dur);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(peak, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(master);
      osc.start(start);
      osc.stop(start + dur + 0.05);

      const len = Math.floor(ctx.sampleRate * 0.07);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (hash2(i, 1234) * 2 - 1) * (1 - i / len);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 420;
      const noiseGain = ctx.createGain();
      noiseGain.gain.value = peak * 0.35;
      src.connect(lp);
      lp.connect(noiseGain);
      noiseGain.connect(master);
      src.start(start);
    };

    const now = ctx.currentTime;
    thump(now, 130, 42, 0.9, 0.45);
    thump(now + 0.18, 98, 30, 1.0, 0.65);
  } catch {
    /* audio unavailable: the wobble still plays */
  }
}

/**
 * Rotating pixel earth: orthographic projection of the land mask onto a
 * disc dome, with continents drifting as the globe spins and a detailed
 * satellite gliding above the limb (blinking beacon, no trail).
 * Click the earth for a decaying wobble and a tudum.
 * Static frame under prefers-reduced-motion.
 */
function EarthCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wobbleRef = useRef(0);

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
    let cells: GlobeCell[] = [];
    let geom = { cx: 0, cy: 0, R: 0, topY: 0 };
    let raf = 0;
    let running = true;
    let visible = true;
    let isDark = document.documentElement.classList.contains("dark");

    const buildCells = () => {
      if (!width || !height) return;
      const oceanStops = isDark ? OCEAN_DARK : OCEAN_LIGHT;
      const landStops = isDark ? LAND_DARK : LAND_LIGHT;

      const cell = width < 480 ? 3.5 : 4;
      const cx = width / 2;
      const R = Math.max(300, Math.min(620, width * 0.62));
      const topY = height * 0.42;
      const cy = topY + R;
      geom = { cx, cy, R, topY };

      const sun = { x: -0.42, y: -0.52, z: 0.74 };
      const sunLen = Math.hypot(sun.x, sun.y, sun.z);
      sun.x /= sunLen;
      sun.y /= sunLen;
      sun.z /= sunLen;

      const cols = Math.floor(width / cell);
      const rows = Math.ceil(height / cell);
      const next: GlobeCell[] = [];

      for (let gy = 0; gy < rows; gy++) {
        const y = gy * cell + cell / 2;
        const vFrac = y / height;
        const bottomFade =
          vFrac > 0.8 ? 1 - ((vFrac - 0.8) / 0.2) * 0.75 : 1;

        for (let gx = 0; gx < cols; gx++) {
          const x = gx * cell + cell / 2;
          const u = (x - cx) / R;
          const v = (y - cy) / R;
          const r2 = u * u + v * v;
          const t = Math.sqrt(r2);
          const threshold =
            (BAYER_4[gy % 4][gx % 4] + 0.5) / 16 +
            (hash2(gx, gy) - 0.5) * 0.05;

          if (r2 > 1) continue;

          const z = Math.sqrt(1 - r2); // toward viewer
          const lat = (Math.asin(Math.max(-1, Math.min(1, -v))) * 180) / Math.PI;
          const lonRel = (Math.atan2(u, z) * 180) / Math.PI;
          const row = Math.round(84.5 - lat);

          const diffuse = Math.max(
            0,
            Math.min(1, u * sun.x + v * sun.y + z * sun.z)
          );
          const rim = t > 0.965;
          const oceanShade = rim
            ? 0.08
            : 0.25 + diffuse * 0.75 - t * 0.12;
          const landShade = rim ? 0.05 : 0.42 + diffuse * 0.38;

          next.push({
            x: gx * cell,
            y: gy * cell,
            row,
            lonRel,
            landColor: ramp(landShade, landStops),
            oceanColor: ramp(oceanShade, oceanStops),
            landDensity: Math.min(1, 0.78 * bottomFade),
            oceanDensity: Math.min(1, (0.26 + diffuse * 0.5) * bottomFade),
            threshold,
          });
        }
      }
      cells = next;
    };

    const drawSatellite = (t: number) => {
      const { cx, cy, R } = geom;
      const ink = isDark ? "#cfe2f5" : "#1a3350";
      // Satellite glides side-to-side on an arc staying ABOVE the limb,
      // always fully visible, never occluded behind or dissolving into
      // the earth. No orbit dots, no trail.
      const sweep = reduced ? 0.55 : Math.sin(t * 0.14) * 0.78;
      const orbitR = R + 34;
      const sp = {
        x: cx + Math.sin(sweep) * orbitR,
        y: cy - Math.cos(sweep) * orbitR,
      };
      const satRot = -0.3 + (reduced ? 0 : Math.cos(t * 0.14) * 0.18);

      const s = Math.max(0.6, Math.min(0.9, R / 640));
      ctx.save();
      ctx.translate(sp.x, sp.y);
      ctx.rotate(satRot);
      ctx.scale(s, s);

      // solar panels with cell grid
      ctx.fillStyle = "#16324f";
      ctx.fillRect(-26, -7, 20, 14);
      ctx.fillRect(6, -7, 20, 14);
      ctx.strokeStyle = "#6ea3dd";
      ctx.lineWidth = 1;
      for (const lx of [-21, -16, -11, 11, 16, 21]) {
        ctx.beginPath();
        ctx.moveTo(lx, -7);
        ctx.lineTo(lx, 7);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(-26, 0);
      ctx.lineTo(26, 0);
      ctx.stroke();

      // gold-foil bus body
      const gold = ctx.createLinearGradient(-6, 0, 6, 0);
      gold.addColorStop(0, "#a8741f");
      gold.addColorStop(0.45, "#f2c96b");
      gold.addColorStop(1, "#c08a2d");
      ctx.fillStyle = gold;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.rect(-6, -4.5, 12, 9);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "rgba(90,58,8,0.55)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(-2.5, -4.5);
      ctx.lineTo(-2.5, 4.5);
      ctx.moveTo(2.5, -4.5);
      ctx.lineTo(2.5, 4.5);
      ctx.stroke();

      // dish + antenna mast
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(0, -6.5, 3.4, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -4.5);
      ctx.lineTo(0, -9);
      ctx.stroke();

      // blinking navigation beacon
      const blink = reduced ? 0.4 : Math.sin(t * 4.2) > 0.55 ? 1 : 0.12;
      ctx.fillStyle = "#e5484d";
      ctx.globalAlpha = blink;
      ctx.beginPath();
      ctx.arc(0, -10, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.restore();
    };

    const draw = (tMs: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      const t = tMs * 0.001;
      const cell = width < 480 ? 3.5 : 4;
      const px = cell - 1;

      // continents drift eastward as the globe spins (~1.8°/s)
      const centerLon = reduced ? 18 : 18 + t * 1.8;

      const buckets = new Map<string, Path2D>();
      for (const c of cells) {
        const lon = (centerLon + c.lonRel + 540) % 360 - 180;
        const col = Math.max(0, Math.min(359, Math.floor(lon + 180)));
        const land = isLandAt(col, c.row);
        const density = land ? c.landDensity : c.oceanDensity;
        if (c.threshold >= density) continue;
        const color = land ? c.landColor : c.oceanColor;
        let path = buckets.get(color);
        if (!path) {
          path = new Path2D();
          buckets.set(color, path);
        }
        path.rect(c.x + 0.5, c.y + 0.5, px, px);
      }

      // click wobble: decaying shake + jelly scale around the disc centre
      ctx.save();
      if (!reduced && wobbleRef.current) {
        const wt = (tMs - wobbleRef.current) / 1000;
        if (wt >= 0 && wt < 1.4) {
          const decay = Math.exp(-wt * 3);
          const dx = Math.sin(wt * 22) * 10 * decay;
          const dy = Math.cos(wt * 19) * 5 * decay;
          const sc = 1 + Math.sin(wt * 20) * 0.012 * decay;
          ctx.translate(geom.cx + dx, geom.cy + dy);
          ctx.scale(sc, sc);
          ctx.translate(-geom.cx, -geom.cy);
        }
      }

      for (const [color, path] of buckets) {
        ctx.fillStyle = color;
        ctx.fill(path);
      }

      drawSatellite(reduced ? 0 : t);
      ctx.restore();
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
      title="Click to shake the earth"
      onClick={() => {
        wobbleRef.current = performance.now();
        playTudum();
      }}
      className="relative h-[300px] w-full cursor-pointer overflow-hidden sm:h-[360px]"
      style={{
        maskImage: "linear-gradient(to bottom, black 76%, transparent 99%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, black 76%, transparent 99%)",
      }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

function VisitorPill() {
  const [count, setCount] = useState<string | null>(null);

  useEffect(() => {
    let raf = 0;
    raf = requestAnimationFrame(() => {
      try {
        const key = "ashish-site-visits";
        const next = Number(window.localStorage.getItem(key) ?? 0) + 1;
        window.localStorage.setItem(key, String(next));
        setCount(String(next));
      } catch {
        setCount("1");
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <span className="font-inter inline-flex items-center rounded-full border border-border bg-muted/40 px-3.5 py-1.5 text-[12px] text-muted-foreground">
      Hi, you are <span className="mx-1 font-semibold text-foreground">#{count ?? "..."}</span> visitor.
    </span>
  );
}

export default function EarthFooter() {
  const GitHubIcon = DATA.contact.social.GitHub.icon;
  const LinkedInIcon = DATA.contact.social.LinkedIn.icon;
  const XIcon = DATA.contact.social.X.icon;

  const pillSocialClass =
    "text-neutral-600 transition-colors hover:text-foreground dark:text-neutral-400 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full";

  return (
    <footer className="relative overflow-hidden">
      <div className="px-6 pt-10 pb-2">
        <div className="text-center">
          <p className="font-serif text-[24px] leading-snug text-foreground italic sm:text-[27px]">
            Talk is cheap. Show me the code.
          </p>
          <p className="mt-2 font-mono text-[11.5px] tracking-[0.2em] text-muted-foreground">
            Linus Torvalds
          </p>

          <p className="mt-4 flex items-center justify-center gap-1.5 font-mono text-[11.5px] text-muted-foreground">
            Made with &lt;3 and lots of coffee.
            <span aria-hidden className="text-sm select-none">☕</span>
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <VisitorPill />

            <span className="inline-flex items-center gap-3.5 rounded-full border border-border bg-muted/40 px-3.5 py-2">
              <a
                href={DATA.contact.social.GitHub.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={pillSocialClass}
              >
                <GitHubIcon className="size-4" aria-hidden />
              </a>
              <a
                href={DATA.contact.social.LinkedIn.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={pillSocialClass}
              >
                <LinkedInIcon className="size-[15px]" aria-hidden />
              </a>
              <a
                href={DATA.contact.social.X.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className={pillSocialClass}
              >
                <XIcon className="size-[14px]" aria-hidden />
              </a>
            </span>

            <a
              href={DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-inter inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3.5 py-1.5 text-[12.5px] font-medium text-foreground/85 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:transition-none"
            >
              <FileText className="size-[15px]" aria-hidden />
              Resume
            </a>

            <span className="font-inter inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3.5 py-1.5 text-[12.5px] font-medium text-foreground/85">
              <Sparkles className="size-[15px] text-indigo-500" aria-hidden />
              Ask AI
            </span>
          </div>
        </div>
      </div>

      <EarthCanvas />
    </footer>
  );
}
