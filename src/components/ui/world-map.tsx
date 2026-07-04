"use client";

import { useMemo, useRef } from "react";
import DottedMap from "dotted-map";
import { useTheme } from "@/context/ThemeProvider";

interface Point {
  lat: number;
  lng: number;
  label?: string;
}

interface WorldMapProps {
  /** Connection lines — each drawn from `start` (hub) to `end`. */
  dots?: Array<{ start: Point; end: Point }>;
  /** The special "home base" point (Gangtok). Label text is optional. */
  hub?: { lat: number; lng: number; label?: string; sublabel?: string };
  lineColor?: string;
  /** When true, lines draw + labels fade in (drive from scroll reveal). */
  animate?: boolean;
}

const SCALE = 10; // viewBox multiplier so radii/strokes stay comfortable

export default function WorldMap({
  dots = [],
  hub,
  lineColor = "#2563EB",
  animate = false,
}: WorldMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const { theme } = useTheme();
  // theme is "light" on server + first client render (matches), then updates — no hydration mismatch
  const isDark = theme === "dark";

  // Build the dotted map of India once per theme
  const { svgMap, region, vbW, vbH } = useMemo(() => {
    const map = new DottedMap({
      height: 60,
      grid: "diagonal",
      countries: ["IND"],
      projection: { name: "equirectangular" },
    });
    const svg = map.getSVG({
      radius: 0.35,
      color: isDark ? "#FFFFFF38" : "#2563EB45",
      shape: "circle",
      backgroundColor: "transparent",
    });
    const img = map.image;
    return {
      svgMap: svg,
      region: img.region,
      vbW: img.width * SCALE,
      vbH: img.height * SCALE,
    };
  }, [isDark]);

  // Equirectangular projection into the India viewBox
  const project = (lat: number, lng: number) => {
    const nx = (lng - region.lng.min) / (region.lng.max - region.lng.min);
    const ny = (region.lat.max - lat) / (region.lat.max - region.lat.min);
    return { x: nx * vbW, y: ny * vbH };
  };

  const createCurvedPath = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const midX = (a.x + b.x) / 2;
    const arc = Math.abs(b.x - a.x) * 0.28 + 26;
    const midY = Math.min(a.y, b.y) - arc;
    return `M ${a.x} ${a.y} Q ${midX} ${midY} ${b.x} ${b.y}`;
  };

  const hubPoint = hub ? project(hub.lat, hub.lng) : null;

  // Floating labels (hub + any endpoint carrying a label)
  const labels: Array<{ x: number; y: number; text: string; sub?: string; primary?: boolean }> = [];
  if (hub && hubPoint && hub.label) {
    labels.push({ x: hubPoint.x, y: hubPoint.y, text: hub.label, sub: hub.sublabel, primary: true });
  }
  dots.forEach((d) => {
    if (d.end.label) {
      const p = project(d.end.lat, d.end.lng);
      labels.push({ x: p.x, y: p.y, text: d.end.label });
    }
  });

  return (
    <div className="w-full relative font-sans" style={{ aspectRatio: `${vbW} / ${vbH}` }}>
      {/* Dotted India silhouette */}
      <img
        src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`}
        className="h-full w-full object-contain pointer-events-none select-none"
        alt="Dotted map of India"
        draggable={false}
      />

      {/* Connections + points */}
      <svg
        ref={svgRef}
        viewBox={`0 0 ${vbW} ${vbH}`}
        className="w-full h-full absolute inset-0 pointer-events-none select-none"
      >
        <defs>
          <linearGradient id="worldmap-path-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={lineColor} stopOpacity="0" />
            <stop offset="12%" stopColor={lineColor} stopOpacity="1" />
            <stop offset="88%" stopColor={lineColor} stopOpacity="1" />
            <stop offset="100%" stopColor={lineColor} stopOpacity="0" />
          </linearGradient>
          <radialGradient id="worldmap-hub-glow">
            <stop offset="0%" stopColor={lineColor} stopOpacity="0.35" />
            <stop offset="100%" stopColor={lineColor} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Curved connection lines */}
        {dots.map((dot, i) => {
          const a = project(dot.start.lat, dot.start.lng);
          const b = project(dot.end.lat, dot.end.lng);
          return (
            <path
              key={`path-${i}`}
              d={createCurvedPath(a, b)}
              fill="none"
              stroke="url(#worldmap-path-gradient)"
              strokeWidth="1.6"
              strokeLinecap="round"
              className={animate ? "worldmap-flow" : ""}
              style={{ strokeDasharray: "9 15", animationDelay: `${i * 0.25}s` }}
            />
          );
        })}

        {/* Endpoint dots (destinations) */}
        {dots.map((dot, i) => {
          const p = project(dot.end.lat, dot.end.lng);
          return (
            <g key={`end-${i}`}>
              <circle cx={p.x} cy={p.y} r="3" fill={lineColor} />
              <circle cx={p.x} cy={p.y} r="3" fill={lineColor} opacity="0.5">
                <animate attributeName="r" from="3" to="11" dur="1.6s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.5" to="0" dur="1.6s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
              </circle>
            </g>
          );
        })}

        {/* Special hub (Gangtok) — larger glow + continuous blue pulse */}
        {hubPoint && (
          <g>
            <circle cx={hubPoint.x} cy={hubPoint.y} r="38" fill="url(#worldmap-hub-glow)" />
            {[0, 0.8].map((delay, k) => (
              <circle key={k} cx={hubPoint.x} cy={hubPoint.y} r="6" fill="none" stroke={lineColor} strokeWidth="1.6" opacity="0.6">
                <animate attributeName="r" from="6" to="30" dur="2.4s" begin={`${delay}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.6" to="0" dur="2.4s" begin={`${delay}s`} repeatCount="indefinite" />
              </circle>
            ))}
            <circle cx={hubPoint.x} cy={hubPoint.y} r="7" fill={lineColor} />
            <circle cx={hubPoint.x} cy={hubPoint.y} r="3" fill="#FFFFFF" />
          </g>
        )}
      </svg>

      {/* Floating HTML labels — outer wrapper positions (no anim), inner fades in */}
      {labels.map((l, i) => {
        const pctX = (l.x / vbW) * 100;
        const pctY = (l.y / vbH) * 100;
        // Hub always sits above its point; other labels drop below only when near the top
        const below = l.primary ? pctY < 12 : pctY < 34;
        const anchor = pctX < 22 ? "left" : pctX > 78 ? "right" : "center";
        const tx = anchor === "center" ? "-50%" : anchor === "left" ? "-14px" : "calc(-100% + 14px)";
        const ty = below ? "14px" : "calc(-100% - 14px)";
        return (
          <div
            key={`label-${i}`}
            className={`absolute pointer-events-none ${l.primary ? "" : "hidden sm:block"}`}
            style={{ left: `${pctX}%`, top: `${pctY}%`, transform: `translate(${tx}, ${ty})` }}
          >
            <div
              className={`worldmap-label ${animate ? "is-animating" : ""}`}
              style={{ animationDelay: `${l.primary ? 0.4 : 1 + i * 0.12}s` }}
            >
              {l.primary ? (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-[#0F172A] border border-primary/25 dark:border-primary/30 shadow-[0_8px_24px_-8px_rgba(37,99,235,0.35)] whitespace-nowrap">
                  <span className="relative flex w-2 h-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-70 animate-ping" />
                    <span className="relative inline-flex rounded-full w-2 h-2 bg-primary" />
                  </span>
                  <span className="text-left leading-tight">
                    <span className="block text-[9px] font-bold uppercase tracking-[0.1em] text-primary">{l.text}</span>
                    {l.sub && <span className="block text-[11px] font-black text-[#111827] dark:text-white -mt-0.5">{l.sub}</span>}
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-sm border border-[#E2E8F0] dark:border-[#334155] shadow-[0_4px_14px_-4px_rgba(0,0,0,0.15)] whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-[10px] font-semibold text-[#111827] dark:text-white">{l.text}</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
