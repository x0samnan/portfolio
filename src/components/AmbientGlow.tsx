import { memo } from "react";

type AmbientGlowProps = {
  reducedMotion: boolean;
};

export const AmbientGlow = memo(function AmbientGlow({
  reducedMotion,
}: AmbientGlowProps) {
  return (
    <div className="fixed inset-0 -z-20 pointer-events-none overflow-hidden">
      {/* single restrained cyan bloom, top-center */}
      <div
        className={[
          "absolute top-[-18%] left-1/2 -translate-x-1/2 w-[70vw] h-[45vw] rounded-full bg-accent/[0.035] blur-[140px] will-change-transform",
          reducedMotion ? "" : "animate-orb-1",
        ].join(" ")}
      />
      {/* faint secondary, bottom-right */}
      <div
        className={[
          "absolute bottom-[-12%] right-[-8%] w-[36vw] h-[36vw] rounded-full bg-accent/[0.02] blur-[120px] will-change-transform",
          reducedMotion ? "" : "animate-orb-2",
        ].join(" ")}
      />
      {/* vignette to pure onyx at the edges */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#030303_90%)]" />
    </div>
  );
});
