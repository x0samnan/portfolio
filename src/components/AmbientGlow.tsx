import { memo } from "react";

type AmbientGlowProps = {
  reducedMotion: boolean;
};

export const AmbientGlow = memo(function AmbientGlow({
  reducedMotion,
}: AmbientGlowProps) {
  return (
    <div className="fixed inset-0 -z-20 pointer-events-none overflow-hidden">
      <div
        className={[
          "absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-accent/[0.04] blur-[120px] will-change-transform",
          reducedMotion ? "" : "animate-orb-1",
        ].join(" ")}
      />
      <div
        className={[
          "absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-accent/[0.03] blur-[120px] will-change-transform",
          reducedMotion ? "" : "animate-orb-2",
        ].join(" ")}
      />
      <div
        className={[
          "absolute top-[40%] left-[60%] w-[30vw] h-[30vw] rounded-full bg-accent-soft/[0.035] blur-[100px] will-change-transform",
          reducedMotion ? "" : "animate-orb-3",
        ].join(" ")}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0c0a09_85%)]" />
    </div>
  );
});
