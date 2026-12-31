import { useEffect, useRef, useState } from "react";
import still from "@/assets/caricature-still.webp";
import wave from "@/assets/caricature-wave.webp";
import { FIGURE, OUTLINE } from "@/data/outline";

const REST = 30_000; // pause between one hello and the next

/** Joseph's caricature: says hi, rests for half a minute, says hi again. */
const Caricature = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState<string | null>(null); // the running animation, if any
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let timer = 0, count = 0, url = "", gone = false;
    let visible = true;
    const watch = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.3 });
    if (ref.current) watch.observe(ref.current);
    const file = fetch(wave).then((r) => (r.ok ? r.blob() : Promise.reject())).catch(() => null);

    const start = async () => {
      // wait until someone is there to be greeted
      if (!visible || document.hidden) {
        timer = window.setTimeout(start, 1000);
        return;
      }
      const blob = await file;
      if (gone) return;
      if (url) URL.revokeObjectURL(url);
      // a fresh address makes the browser play it again from the first frame
      url = blob ? URL.createObjectURL(blob) : "";
      setPlay(url || `${wave}?hello=${++count}`);
    };
    const onPlaying = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setPlay(null);
        setShown(false);
        timer = window.setTimeout(start, REST);
      }, FIGURE.playMs + 200);
    };
    const node = ref.current;
    node?.addEventListener("hello", onPlaying);
    timer = window.setTimeout(start, 900);
    return () => {
      gone = true;
      window.clearTimeout(timer);
      watch.disconnect();
      node?.removeEventListener("hello", onPlaying);
      if (url) URL.revokeObjectURL(url);
    };
  }, []);

  return (
    <div ref={ref} className="relative w-full" style={{ aspectRatio: `${FIGURE.width} / ${FIGURE.height}` }}>
      <svg aria-hidden="true" viewBox={`0 0 ${FIGURE.width} ${FIGURE.height}`} className="absolute inset-0 h-full w-full overflow-visible">
        <path d={OUTLINE} fill="none" stroke="hsl(215 25% 35% / 0.22)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path d={OUTLINE} pathLength={1000} fill="none" stroke="hsl(207 75% 48% / 0.75)" strokeWidth="2.4" strokeLinecap="round" className="hero-trace" />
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
