import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { blueprintBackgroundStyle, GC_TOKENS } from "../theme";

// Placeholder composition — to be implemented by $0 Gas City Polecat
export const GasCityTutorPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ ...blueprintBackgroundStyle, justifyContent: "center", alignItems: "center" }}>
      <Audio src={staticFile("audio/gct-master.mp3")} />
      <h1 style={{ color: GC_TOKENS.gold300 }}>Gas City Tutor v3.0 — Steampunk Promo</h1>
    </AbsoluteFill>
  );
};
