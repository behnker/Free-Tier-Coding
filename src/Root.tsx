import React from "react";
import { Composition } from "remotion";
import { GasCityTutorPromo } from "./videos/GasCityTutorPromo";
import { FreeRouterExplainer } from "./videos/FreeRouterExplainer";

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
    </>
  );
};
