import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { getThemeBackgroundStyle } from "../templates/themes";

export const NexiteCeoBriefing: React.FC = () => {
  return (
    <AbsoluteFill style={getThemeBackgroundStyle("executive-minimal")}>
      <Audio src={staticFile("audio/nexite-ceo-master.mp3")} />
    </AbsoluteFill>
  );
};
