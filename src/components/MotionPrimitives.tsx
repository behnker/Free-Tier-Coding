// src/components/MotionPrimitives.tsx — Rich Multi-Layer Animation & Beat-Reactive Graphics Primitives
import React from "react";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { BRAND_THEMES, BrandThemeId } from "../templates/themes";

export const ParallaxGearField: React.FC<{
  themeId?: BrandThemeId;
  opacity?: number;
}> = ({ themeId = "steampunk-glass", opacity = 0.22 }) => {
  const frame = useCurrentFrame();
  const t = BRAND_THEMES[themeId] || BRAND_THEMES["steampunk-glass"];
  const gears = [
    { x: 140, y: 150, r: 115, teeth: 14, speed: 0.35, color: t.accentPrimary },
    { x: 1780, y: 190, r: 145, teeth: 18, speed: -0.26, color: t.accentSecondary },
    { x: 1710, y: 920, r: 125, teeth: 16, speed: 0.31, color: t.accentPrimary },
    { x: 180, y: 940, r: 95, teeth: 12, speed: -0.42, color: t.accentTertiary },
  ];

  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity }}
    >
      {gears.map((g, idx) => {
        const angle = frame * g.speed;
        const spokes = Array.from({ length: g.teeth });
        return (
          <g key={idx} transform={`translate(${g.x}, ${g.y}) rotate(${angle})`}>
            <circle cx={0} cy={0} r={g.r} fill="none" stroke={g.color} strokeWidth={3} strokeDasharray="12 8" />
            <circle cx={0} cy={0} r={g.r * 0.68} fill="none" stroke={g.color} strokeWidth={2} />
            <circle cx={0} cy={0} r={g.r * 0.22} fill="none" stroke={g.color} strokeWidth={4} />
            {spokes.map((_, sIdx) => {
              const a = (sIdx * 360) / g.teeth;
              return (
                <rect
                  key={sIdx}
                  x={-5}
                  y={-g.r - 11}
                  width={10}
                  height={16}
                  rx={2}
                  fill={g.color}
                  transform={`rotate(${a})`}
                />
              );
            })}
          </g>
        );
      })}
    </svg>
  );
};

export const FloatingEmberParticles: React.FC<{
  count?: number;
  color?: string;
  speed?: number;
}> = ({ count = 34, color = "#f2d995", speed = 1 }) => {
  const frame = useCurrentFrame();
  const particles = Array.from({ length: count }).map((_, i) => {
    const seed = (i * 9301 + 49297) % 233280;
    const norm = seed / 233280;
    const xBase = (i * 197) % 1920;
    const driftX = Math.sin((frame * 0.02 * speed) + i) * 28;
    const y = (1080 - (((frame * (0.9 + norm * 1.4) * speed) + i * 83) % 1140));
    const size = 2.5 + (i % 5) * 1.3;
    const alpha = 0.18 + (norm * 0.45);
    return { x: xBase + driftX, y, size, alpha };
  });

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {particles.map((p, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: color,
            opacity: p.alpha,
            boxShadow: `0 0 ${p.size * 3}px ${color}`,
          }}
        />
      ))}
    </div>
  );
};

export function useAudioEnergy(audioSrc: string): { bass: number; mid: number; high: number; spectrum32: number[] } {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(staticFile(audioSrc));

  let spectrum32: number[];
  if (audioData) {
    try {
      spectrum32 = visualizeAudio({
        fps,
        frame,
        audioData,
        numberOfSamples: 32,
      });
    } catch {
      spectrum32 = Array.from({ length: 32 }).map(
        (_, i) => 0.16 + 0.24 * Math.abs(Math.sin(frame * 0.11 + i * 0.35))
      );
    }
  } else {
    spectrum32 = Array.from({ length: 32 }).map(
      (_, i) => 0.16 + 0.24 * Math.abs(Math.sin(frame * 0.11 + i * 0.35))
    );
  }
  const avg = (arr: number[]) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);
  const bass = Math.min(1, avg(spectrum32.slice(0, 6)) * 2.2);
  const mid = Math.min(1, avg(spectrum32.slice(6, 18)) * 2.4);
  const high = Math.min(1, avg(spectrum32.slice(18, 32)) * 2.8);
  return { bass, mid, high, spectrum32 };
}

export const AudioReactiveSpectrum: React.FC<{
  audioSrc: string;
  bars?: number;
  themeId?: BrandThemeId;
  intensity?: number;
  height?: number;
}> = ({
  audioSrc,
  bars = 32,
  themeId = "steampunk-glass",
  intensity = 1.0,
  height = 76,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = BRAND_THEMES[themeId] || BRAND_THEMES["steampunk-glass"];
  const audioData = useAudioData(staticFile(audioSrc));
  const pow2Samples = Math.pow(2, Math.max(4, Math.min(9, Math.ceil(Math.log2(Math.max(4, bars))))));

  let spectrum: number[];
  if (audioData) {
    try {
      spectrum = visualizeAudio({
        fps,
        frame,
        audioData,
        numberOfSamples: pow2Samples,
      }).slice(0, bars);
    } catch {
      spectrum = Array.from({ length: bars }).map(
        (_, i) => 0.15 + 0.25 * Math.abs(Math.sin(frame * 0.12 + i * 0.4))
      );
    }
  } else {
    spectrum = Array.from({ length: bars }).map(
      (_, i) => 0.15 + 0.25 * Math.abs(Math.sin(frame * 0.12 + i * 0.4))
    );
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: 6,
        height,
      }}
    >
      {spectrum.map((val, i) => {
        const boosted = Math.min(1, Math.pow(val * 1.8 * intensity, 0.78));
        const barH = Math.max(6, Math.round(boosted * height));
        const isGold = i % 3 === 0;
        const col = isGold ? t.accentPrimary : t.accentSecondary;
        return (
          <div
            key={i}
            style={{
              width: 9,
              height: barH,
              borderRadius: 99,
              background: `linear-gradient(180deg, ${col}, ${col}55)`,
              boxShadow: boosted > 0.45 ? `0 0 14px ${col}88` : "none",
            }}
          />
        );
      })}
    </div>
  );
};

export const ThreeDGlassCard: React.FC<{
  children: React.ReactNode;
  enterFrame?: number;
  themeId?: BrandThemeId;
  highlight?: boolean;
  style?: React.CSSProperties;
}> = ({
  children,
  enterFrame = 0,
  themeId = "steampunk-glass",
  highlight = false,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = BRAND_THEMES[themeId] || BRAND_THEMES["steampunk-glass"];
  const prog = spring({
    fps,
    frame: Math.max(0, frame - enterFrame),
    config: { damping: 16, stiffness: 110, mass: 0.8 },
  });
  const tiltY = Math.sin((frame - enterFrame) * 0.025) * 2.2;
  const translateY = interpolate(prog, [0, 1], [34, 0]);
  const opacity = interpolate(prog, [0, 0.7], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        background: t.glassBg,
        border: `1.5px solid ${highlight ? t.accentBorder : t.glassBorder}`,
        borderRadius: 20,
        padding: 26,
        opacity,
        transform: `perspective(1200px) translateY(${translateY}px) rotateY(${tiltY}deg)`,
        boxShadow: highlight
          ? `0 0 34px ${t.accentPrimary}30, 0 22px 46px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.18)`
          : "0 18px 42px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.12)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
