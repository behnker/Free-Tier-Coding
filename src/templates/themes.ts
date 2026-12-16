// src/templates/themes.ts — 6 Selectable Brand & Visual Theme Templates for Code-as-Video
import React from "react";

export type BrandThemeId =
  | "steampunk-glass"
  | "executive-minimal"
  | "neon-launch"
  | "aurora-zen"
  | "daylight-editorial"
  | "nexite-phygital";

export interface BrandThemeTemplate {
  id: BrandThemeId;
  name: string;
  tagline: string;
  bgBase: string;
  bgSecondary: string;
  glassBg: string;
  glassBorder: string;
  accentBorder: string;
  accentPrimary: string;
  accentSecondary: string;
  accentTertiary: string;
  textPrimary: string;
  textMuted: string;
  gridColor: string;
  fontDisplay: string;
  fontLabel: string;
  fontMono: string;
}

export const BRAND_THEMES: Record<BrandThemeId, BrandThemeTemplate> = {
  "steampunk-glass": {
    id: "steampunk-glass",
    name: "Gas City Steampunk Glass",
    tagline: "Smoked-sapphire blueprint grid, frosted glassmorphism, and focused burnished gold",
    bgBase: "#050912",
    bgSecondary: "#0a1422",
    glassBg: "rgba(12, 22, 38, 0.78)",
    glassBorder: "rgba(206, 215, 226, 0.20)",
    accentBorder: "rgba(215, 179, 93, 0.55)",
    accentPrimary: "#f2d995",
    accentSecondary: "#6db58a",
    accentTertiary: "#6ec4e8",
    textPrimary: "#eef3fa",
    textMuted: "#9fb0c7",
    gridColor: "rgba(206, 215, 226, 0.045)",
    fontDisplay: "'Space Grotesk', 'Segoe UI', system-ui, sans-serif",
    fontLabel: "'Saira', 'Space Grotesk', system-ui, sans-serif",
    fontMono: "'IBM Plex Mono', 'Consolas', monospace",
  },
  "executive-minimal": {
    id: "executive-minimal",
    name: "Executive Boardroom Slate & Brass",
    tagline: "Calm architectural slate, warm champagne gold, and outcome-first executive clarity",
    bgBase: "#080d16",
    bgSecondary: "#101928",
    glassBg: "rgba(16, 26, 42, 0.84)",
    glassBorder: "rgba(226, 232, 240, 0.16)",
    accentBorder: "rgba(228, 193, 118, 0.50)",
    accentPrimary: "#e4c176",
    accentSecondary: "#67c39f",
    accentTertiary: "#93c5fd",
    textPrimary: "#f8fafc",
    textMuted: "#a8b6c8",
    gridColor: "rgba(226, 232, 240, 0.03)",
    fontDisplay: "'Space Grotesk', 'Segoe UI', system-ui, sans-serif",
    fontLabel: "'Space Grotesk', system-ui, sans-serif",
    fontMono: "'IBM Plex Mono', monospace",
  },
  "neon-launch": {
    id: "neon-launch",
    name: "Kinetic Product Launch",
    tagline: "High-contrast obsidian, electric emerald, burnished gold, and launch-keynote energy",
    bgBase: "#040711",
    bgSecondary: "#0b1329",
    glassBg: "rgba(11, 20, 42, 0.80)",
    glassBorder: "rgba(130, 224, 170, 0.24)",
    accentBorder: "rgba(242, 217, 149, 0.62)",
    accentPrimary: "#82e0aa",
    accentSecondary: "#f2d995",
    accentTertiary: "#60a5fa",
    textPrimary: "#f4f8ff",
    textMuted: "#a3b8d6",
    gridColor: "rgba(130, 224, 170, 0.04)",
    fontDisplay: "'Space Grotesk', system-ui, sans-serif",
    fontLabel: "'Saira', system-ui, sans-serif",
    fontMono: "'IBM Plex Mono', monospace",
  },
  "aurora-zen": {
    id: "aurora-zen",
    name: "Aurora Silk & Deep Resonance",
    tagline: "Meditative midnight indigo, liquid jade ribbons, and warm amber harmonic glow",
    bgBase: "#040814",
    bgSecondary: "#09152b",
    glassBg: "rgba(10, 22, 44, 0.62)",
    glassBorder: "rgba(147, 197, 253, 0.18)",
    accentBorder: "rgba(110, 231, 183, 0.42)",
    accentPrimary: "#6ee7b7",
    accentSecondary: "#93c5fd",
    accentTertiary: "#fcd34d",
    textPrimary: "#f0f7ff",
    textMuted: "#9cb3cf",
    gridColor: "rgba(147, 197, 253, 0.02)",
    fontDisplay: "'Space Grotesk', system-ui, sans-serif",
    fontLabel: "'Saira', system-ui, sans-serif",
    fontMono: "'IBM Plex Mono', monospace",
  },
  "daylight-editorial": {
    id: "daylight-editorial",
    name: "Daylight Archival Paper & Brass",
    tagline: "Warm drafting-room parchment, deep blueprint ink, and antique bronze accents",
    bgBase: "#f6f2e9",
    bgSecondary: "#ebe4d4",
    glassBg: "rgba(255, 252, 245, 0.86)",
    glassBorder: "rgba(24, 36, 56, 0.14)",
    accentBorder: "rgba(169, 126, 55, 0.48)",
    accentPrimary: "#8c621f",
    accentSecondary: "#1f7a53",
    accentTertiary: "#1d5f8a",
    textPrimary: "#121b2b",
    textMuted: "#4b5b73",
    gridColor: "rgba(18, 27, 43, 0.045)",
    fontDisplay: "'Space Grotesk', system-ui, sans-serif",
    fontLabel: "'Saira', system-ui, sans-serif",
    fontMono: "'IBM Plex Mono', monospace",
  },
  "nexite-phygital": {
    id: "nexite-phygital",
    name: "Nexite.io Phygital Retail Intelligence",
    tagline: "Deep phygital store navy (#0A1428), signature Nexite coral (#FE6E4C / #FE987F), connected-merchandise blue (#45A7CE), and crisp store telemetry cards",
    bgBase: "#0a1428",
    bgSecondary: "#101c2a",
    glassBg: "rgba(16, 28, 44, 0.86)",
    glassBorder: "rgba(148, 163, 184, 0.22)",
    accentBorder: "rgba(254, 110, 76, 0.64)",
    accentPrimary: "#fe6e4c",
    accentSecondary: "#45a7ce",
    accentTertiary: "#13a86b",
    textPrimary: "#f9fafb",
    textMuted: "#b6c4d6",
    gridColor: "rgba(69, 167, 206, 0.055)",
    fontDisplay: "'Montserrat', 'Libre Franklin', 'Space Grotesk', system-ui, sans-serif",
    fontLabel: "'Libre Franklin', 'Montserrat', system-ui, sans-serif",
    fontMono: "'IBM Plex Mono', 'Consolas', monospace",
  },
};

export function getThemeBackgroundStyle(themeId: BrandThemeId): React.CSSProperties {
  const t = BRAND_THEMES[themeId] || BRAND_THEMES["steampunk-glass"];
  return {
    backgroundColor: t.bgBase,
    backgroundImage: [
      `radial-gradient(circle at 16% 18%, ${t.accentPrimary}22, transparent 45%)`,
      `radial-gradient(circle at 84% 78%, ${t.accentSecondary}1f, transparent 48%)`,
      `linear-gradient(${t.gridColor} 1px, transparent 1px)`,
      `linear-gradient(90deg, ${t.gridColor} 1px, transparent 1px)`,
    ].join(", "),
    backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px",
    color: t.textPrimary,
    fontFamily: t.fontDisplay,
  };
}
