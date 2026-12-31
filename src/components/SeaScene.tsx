import { useEffect, useRef, useState } from "react";
import { startFlatSea } from "@/lib/sea/flat";

declare global {
  interface Window {
    __fishSide?: "left" | "right";
  }
}

/**
 * The footer seen from a drone: surf washing up to the end of the page, pale water, the name
 * resting under the surface and a paddler crossing in a canoe. It is rendered in 3D where the
 * computer can manage it, and drawn from snapshots of the same scene where it cannot.
 */
const SeaScene = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [light, setLight] = useState(false);

  useEffect(() => {
    const canvas = ref.current!;
    if (light) return startFlatSea(canvas);
    let stop: (() => void) | undefined;
    let gone = false;
    const giveUp = () => !gone && setLight(true);
    void import("@/lib/sea/scene")
      .then(({ startSea }) => {
        if (!gone) stop = startSea(canvas, giveUp);
      })
      .catch(giveUp);
    return () => {
      gone = true;
      stop?.();
    };
  }, [light]);

  // a canvas can only ever draw one way, so switching means a new one
  return <canvas key={light ? "light" : "full"} ref={ref} id="sea" role="img" aria-label="Joseph, under the sea" className="pointer-events-none absolute inset-x-0 -top-20 h-[calc(100%+5rem)] w-full" />;
};

export default SeaScene;
