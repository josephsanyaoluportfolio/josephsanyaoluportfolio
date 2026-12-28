import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { LagosScene } from "@/lib/lagosScene";

// One full day: long daylight, a soft dusk, then night
const DAY = 150, DUSK = 10, NIGHT = 70, DAWN = 10;
const CYCLE = DAY + DUSK + NIGHT + DAWN;
const nightAt = (t: number) => {
  const p = t % CYCLE;
  if (p < DAY) return 0;
  if (p < DAY + DUSK) return (p - DAY) / DUSK;
  if (p < DAY + DUSK + NIGHT) return 1;
  return 1 - (p - DAY - DUSK - NIGHT) / DAWN;
};

const DesignExpressFooter = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pinned = useRef<number | null>(null);
  const [isNight, setIsNight] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const scene = new LagosScene();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, last = 0, clock = 0, visible = false;

    const size = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scene.resize(width, height);
      scene.draw(ctx);
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
      last = now;
      clock += dt;
      const target = pinned.current ?? nightAt(clock);
      scene.night += Math.max(-dt / 1.6, Math.min(dt / 1.6, target - scene.night));
      setIsNight(scene.night > 0.5);
      if (!still) scene.update(dt);
      scene.draw(ctx);
      frame = requestAnimationFrame(tick);
    };

    const resizer = new ResizeObserver(size);
    resizer.observe(canvas);
    // Only animate while the footer is on screen
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) {
        visible = true;
        last = 0;
        frame = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && visible) {
        visible = false;
        cancelAnimationFrame(frame);
      }
    });
    watcher.observe(canvas);
    return () => {
      resizer.disconnect();
      watcher.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section aria-label="Lagos lagoon bridge" className="relative h-[27rem] w-full sm:h-[30rem] lg:h-[35rem]">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Animated aerial view of traffic and walkers on a Lagos bridge, with boats on the lagoon below"
        className="absolute inset-0 h-full w-full"
      />
      <button
        type="button"
        onClick={() => (pinned.current = isNight ? 0 : 1)}
        aria-label={isNight ? "Switch to day" : "Switch to night"}
        className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-border/60 bg-background/85 px-3.5 py-1.5 font-sans text-xs font-semibold text-foreground shadow-sm backdrop-blur-md transition-transform hover:scale-105 sm:right-6 sm:top-6"
      >
        {isNight ? <Moon size={14} /> : <Sun size={14} />} 24H
      </button>
    </section>
  );
};

export default DesignExpressFooter;
