import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    __fishSide?: "left" | "right";
  }
}

/**
 * The footer seen from a drone: surf washing up to the end of the page, pale water, the name
 * resting under the surface and a paddler crossing in a canoe. The 3D code loads separately.
 */
const SeaScene = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [plain, setPlain] = useState(false); // no 3D graphics on this device

  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    void import("@/lib/sea/scene")
      .then(({ startSea }) => {
        if (!gone && ref.current) stop = startSea(ref.current);
      })
      .catch(() => !gone && setPlain(true));
    return () => {
      gone = true;
      stop?.();
    };
  }, []);

  return (
    <>
      <canvas ref={ref} id="sea" role="img" aria-label="Joseph, under the sea" className="pointer-events-none absolute inset-x-0 -top-20 h-[calc(100%+5rem)] w-full" />
      {plain && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden bg-gradient-to-b from-[#f2f8fb] to-[#cfe3f2]">
          <span className="font-serif text-[27vw] font-bold leading-[0.95] text-[#3d6f96]/30">Joseph</span>
        </div>
      )}
    </>
  );
};

export default SeaScene;
