import { memo } from "react";
import { AmbientGlow } from "./AmbientGlow";
import { CustomCursor } from "./CustomCursor";
import { ShaderBackground } from "./ShaderBackground";
import { useReducedMotion } from "../hooks/useReducedMotion";

export const Atmosphere = memo(function Atmosphere() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <ShaderBackground reducedMotion={reducedMotion} />
      <AmbientGlow reducedMotion={reducedMotion} />
      <CustomCursor />
    </>
  );
});
