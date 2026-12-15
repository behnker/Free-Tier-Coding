import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { getThemeBackgroundStyle } from "../templates/themes";

export const MarketingLaunchVideo: React.FC = () => {
  return (
    <AbsoluteFill style={getThemeBackgroundStyle("neon-launch")}>
      <Audio src={staticFile("audio/marketing-launch-master.mp3")} />
    </AbsoluteFill>
  );
};
