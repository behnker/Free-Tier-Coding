import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { getThemeBackgroundStyle } from "../templates/themes";

export const RelaxingMusicVisualizer: React.FC = () => {
  return (
    <AbsoluteFill style={getThemeBackgroundStyle("aurora-zen")}>
      <Audio src={staticFile("audio/relaxing-music-master.mp3")} />
    </AbsoluteFill>
  );
};
