import React from "react";
import { Composition } from "remotion";
import { GasCityTutorPromo } from "./videos/GasCityTutorPromo";
import { FreeRouterExplainer } from "./videos/FreeRouterExplainer";
import { NexiteCeoBriefing } from "./videos/NexiteCeoBriefing";
import { MarketingLaunchVideo } from "./videos/MarketingLaunchVideo";
import { CharacterMusicVideo } from "./videos/CharacterMusicVideo";
import { RelaxingMusicVisualizer } from "./videos/RelaxingMusicVisualizer";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GasCityTutorPromo"
        component={GasCityTutorPromo}
        durationInFrames={1620}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="FreeRouterExplainer"
        component={FreeRouterExplainer}
        durationInFrames={1830}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="NexiteCeoBriefing"
        component={NexiteCeoBriefing}
        durationInFrames={2100}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="MarketingLaunchVideo"
        component={MarketingLaunchVideo}
        durationInFrames={1350}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="CharacterMusicVideo"
        component={CharacterMusicVideo}
        durationInFrames={1110}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="RelaxingMusicVisualizer"
        component={RelaxingMusicVisualizer}
        durationInFrames={1350}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
