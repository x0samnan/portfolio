import { memo } from "react";
import { AmbientGlow } from "./AmbientGlow";
import { CustomCursor } from "./CustomCursor";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Atmosphere — background layers for the whole page.
 * Onyx void + restrained cyan bloom + custom cursor.
 * (Grain overlay and shader nebula removed — crisp render, terminal-clean.)
 */
export const Atmosphere = memo(function Atmosphere() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <AmbientGlow reducedMotion={reducedMotion} />
      <CustomCursor />
    </>
  );
});
