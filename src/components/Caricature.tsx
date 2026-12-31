import { useEffect, useRef, useState } from "react";
import still from "@/assets/caricature-still.webp";
import wave from "@/assets/caricature-wave.webp";
import { FIGURE, FRAMES, POSES, STILL_OUTLINE } from "@/data/outline";

const REST = 30_000; // pause between one hello and the next

/**
 * Joseph's caricature: says hi, rests for half a minute, says hi again, and says it at once when
 * hovered or tapped. The line around him follows each pose.
 */
const Caricature = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState<string | null>(null); // the running animation, if any
  const [shown, setShown] = useState(false);
  const hello = useRef<() => void>(() => {});
  const edge = useRef<SVGPathElement>(null);
  const trace = useRef<SVGPathElement>(null);

  useEffect(() => {
    let timer = 0, count = 0, url = "", gone = false;
    let visible = true, busy = false, raf = 0;
    const draw = (d: string) => {
      edge.current?.setAttribute("d", d);
      trace.current?.setAttribute("d", d);
    };
    // keeps the line in step with the frame on screen
    const follow = () => {
      const began = performance.now();
      let last = -1;
      const tick = (now: number) => {
        let t = now - began, i = 0;
        while (i < FRAMES.length && t >= FRAMES[i][1]) t -= FRAMES[i++][1];
        const pose = FRAMES[Math.min(i, FRAMES.length - 1)][0];
        if (pose !== last) draw(POSES[(last = pose)]);
        if (i < FRAMES.length) raf = requestAnimationFrame(tick);
      };
      tick(began);
    };
    const watch = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.3 });
    if (ref.current) watch.observe(ref.current);
    const file = fetch(wave).then((r) => (r.ok ? r.blob() : Promise.reject())).catch(() => null);

    const start = async () => {
      // wait until someone is there to be greeted
      if (!visible || document.hidden) {
        timer = window.setTimeout(start, 1000);
        return;
      }
      busy = true;
      const blob = await file;
      if (gone) return;
      if (url) URL.revokeObjectURL(url);
      // a fresh address makes the browser play it again from the first frame
      url = blob ? URL.createObjectURL(blob) : "";
      setPlay(url || `${wave}?hello=${++count}`);
    };
    const onPlaying = () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      follow();
      timer = window.setTimeout(() => {
        busy = false;
        draw(STILL_OUTLINE);
        setPlay(null);
        setShown(false);
        timer = window.setTimeout(start, REST);
      }, FIGURE.playMs + 200);
    };
    // asked for: wave now, unless he is already waving
    hello.current = () => {
      if (busy) return;
      window.clearTimeout(timer);
      visible = true;
      void start();
    };
    const node = ref.current;
    node?.addEventListener("hello", onPlaying);
    timer = window.setTimeout(start, 900);
    return () => {
      gone = true;
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      watch.disconnect();
      node?.removeEventListener("hello", onPlaying);
      if (url) URL.revokeObjectURL(url);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-caricature
      onClick={() => hello.current()}
      onPointerEnter={(e) => e.pointerType === "mouse" && hello.current()}
      className="relative w-full cursor-pointer [-webkit-tap-highlight-color:transparent]" style={{ aspectRatio: `${FIGURE.width} / ${FIGURE.height}` }}
    >
      <svg aria-hidden="true" viewBox={`0 0 ${FIGURE.width} ${FIGURE.height}`} className="absolute inset-0 h-full w-full overflow-visible">
        <path ref={edge} d={STILL_OUTLINE} fill="none" stroke="hsl(215 25% 35% / 0.22)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path ref={trace} d={STILL_OUTLINE} pathLength={1000} fill="none" stroke="hsl(207 75% 48% / 0.75)" strokeWidth="2.4" strokeLinecap="round" className="hero-trace" />
      </svg>
      <img src={still} alt="Cartoon of Joseph Sanyaolu waving hello" draggable={false} className={`absolute inset-0 h-full w-full select-none ${shown ? "opacity-0" : ""}`} />
      {play && (
        <img
          src={play}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full select-none"
          onLoad={() => {
            setShown(true);
            ref.current?.dispatchEvent(new CustomEvent("hello"));
          }}
        />
      )}
    </div>
  );
};

export default Caricature;
