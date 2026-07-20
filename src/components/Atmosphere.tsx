import { memo } from "react";
import { AmbientGlow } from "./AmbientGlow";
import { CustomCursor } from "./CustomCursor";
import { ShaderBackground } from "./ShaderBackground";
import { Grain } from "../motion/Grain";
import { useReducedMotion } from "../hooks/useReducedMotion";

export const Atmosphere = memo(function Atmosphere() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <ShaderBackground reducedMotion={reducedMotion} />
      <AmbientGlow reducedMotion={reducedMotion} />
      {/* Cinematic film grain over the whole experience */}
      <Grain opacity={0.045} />
      <CustomCursor />
    </>
  );
});
