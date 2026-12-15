import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { blueprintBackgroundStyle, GC_TOKENS } from "../theme";

// Placeholder composition — to be implemented by $0 Gas City Polecat
export const FreeRouterExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ ...blueprintBackgroundStyle, justifyContent: "center", alignItems: "center" }}>
      <Audio src={staticFile("audio/freerouter-master.mp3")} />
      <h1 style={{ color: GC_TOKENS.gold300 }}>gc-free-router v2.1 — Steampunk Explainer</h1>
    </AbsoluteFill>
  );
};
