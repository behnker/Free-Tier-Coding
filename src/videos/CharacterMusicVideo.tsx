import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { getThemeBackgroundStyle } from "../templates/themes";

export const CharacterMusicVideo: React.FC = () => {
  return (
    <AbsoluteFill style={getThemeBackgroundStyle("steampunk-glass")}>
      <Audio src={staticFile("audio/character-music-master.mp3")} />
    </AbsoluteFill>
  );
};
