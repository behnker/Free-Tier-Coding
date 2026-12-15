// Official Gas City Steampunk + Smoked-Sapphire Glassmorphic + Focused Burnished-Gold Tokens
import React from "react";

export const GC_TOKENS = {
  navy950: "#03060c",
  navy900: "#050912",
  navy880: "#0a1422",
  navy820: "#101e33",
  glassBg: "rgba(12, 22, 38, 0.76)",
  glassStrong: "rgba(16, 29, 49, 0.88)",
  glassBorder: "rgba(206, 215, 226, 0.20)",
  goldBorder: "rgba(215, 179, 93, 0.52)",
  gold300: "#f2d995",
  gold400: "#d7b35d",
  gold600: "#a97e37",
  emerald: "#6db58a",
  emeraldBright: "#82e0aa",
  cyan: "#6ec4e8",
  crimson: "#e06c75",
  textPrimary: "#eef3fa",
  textMuted: "#9fb0c7",
  fontDisplay: "'Space Grotesk', 'Segoe UI', system-ui, sans-serif",
  fontLabel: "'Saira', 'Space Grotesk', system-ui, sans-serif",
  fontMono: "'IBM Plex Mono', 'Consolas', monospace",
};

export const blueprintBackgroundStyle: React.CSSProperties = {
  backgroundColor: GC_TOKENS.navy900,
  backgroundImage: [
    "radial-gradient(circle at 18% 16%, rgba(215, 179, 93, 0.14), transparent 44%)",
    "radial-gradient(circle at 82% 80%, rgba(109, 181, 138, 0.12), transparent 46%)",
    "linear-gradient(rgba(206, 215, 226, 0.045) 1px, transparent 1px)",
    "linear-gradient(90deg, rgba(206, 215, 226, 0.045) 1px, transparent 1px)",
  ].join(", "),
  backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px",
  color: GC_TOKENS.textPrimary,
  fontFamily: GC_TOKENS.fontDisplay,
};

export const glassPanelStyle: React.CSSProperties = {
  background: GC_TOKENS.glassBg,
  border: `1px solid ${GC_TOKENS.glassBorder}`,
  borderRadius: 20,
  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
};

export const goldGlassPanelStyle: React.CSSProperties = {
  ...glassPanelStyle,
  border: `1.5px solid ${GC_TOKENS.goldBorder}`,
  boxShadow: "0 0 36px rgba(207, 165, 72, 0.20), 0 20px 48px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(242, 217, 149, 0.25)",
};
