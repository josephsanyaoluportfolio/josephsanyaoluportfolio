import "@/styles/pond.css";
import { useEffect, useRef } from "react";
import { drawGoldfish } from "@/lib/goldfish";
import { collectFrames, inside, onScreen, passUnder, type Box, type Frame } from "@/lib/frames";

const READABLE = "h1,h2,h3,h4,p,li,dt,dd,blockquote";


/**
 * The page as a shallow pond: faint light on the water behind everything, and one goldfish that
 * follows the reader, keeps to the edges while they read, slips away when poked and comes back.
 */
const PondLife = () => {
  const lightRef = useRef<HTMLCanvasElement>(null);
  const fishRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const light = lightRef.current!;
    const canvas = fishRef.current!;
    const lctx = light.getContext("2d")!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, dpr = 1;
    const size = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      light.width = Math.ceil(W / 9);
      light.height = Math.ceil(H / 9);
    };
    size();

    // ---- light on the water, always behind the page ----
    const drawLight = (t: number) => {
      const w = light.width, h = light.height;
      const img = lctx.createImageData(w, h);
      const scroll = window.scrollY / 9;
      const phone = W < 768;
      // phones keep the fine ripples; larger screens get only broad, soft swells with no lines
      const scale = phone ? 0.16 : 0.045;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const u = x * scale, v = (y + scroll * 0.4) * scale;
          const a = Math.sin(u + Math.sin(v * 0.7 + t * 0.5) * 1.6 + t * 0.35);
          const b = Math.sin(v * 1.1 + Math.sin(u * 0.8 - t * 0.4) * 1.6 - t * 0.3);
          const glow = phone ? Math.max(0, 1 - Math.abs(a + b) * 1.5) ** 2 * 14 : ((a + b + 2) / 4) ** 2 * 11;
          const i = (y * w + x) * 4;
          img.data[i] = 70;
          img.data[i + 1] = 150;
          img.data[i + 2] = 210;
          img.data[i + 3] = glow;
        }
      }
      lctx.putImageData(img, 0, 0);
    };

    // ---- what the fish swims under ----
    let frames: Frame[] = [], words: Frame[] = [], sections: Frame[] = [];
    let solid: Box[] = [], text: Box[] = [], plain: Box[] = [];
    let scanAt = 0;
    const scan = (now: number) => {
      if (now - scanAt > 900) {
        scanAt = now;
        const found = collectFrames(document.getElementById("root")!);
        frames = found.frames;
        sections = found.plain;
        words = found.words.map((el) => ({ el, radius: 6 }));
      }
      solid = onScreen(frames, W, H);
      text = onScreen(words, W, H);
      plain = onScreen(sections, W, H);
    };

    // ---- the fish ----
    const fish = { x: -80, y: H * 0.86, heading: 0, spin: 0, speed: 60, swim: 0, turn: 0, alpha: 1, depth: 0 };
    let goal = { x: W * 0.85, y: H * 0.6 };
    let nextGoal = 0, hiddenUntil = 0, fleeUntil = 0, lastScroll = window.scrollY, lastMoved = performance.now();
    let seaSince = 0, nextRipple = 0, nextShake = 0;
    const ripples: { x: number; y: number; born: number }[] = [];
    const length = () => Math.max(50, Math.min(96, W * 0.055));
    // at the top of a page the fish calls by every so often, low down, so it is noticed
    let visitAt = performance.now() + 1500, visitUntil = 0;
    const visit = (now: number) => {
      const fromLeft = fish.x < W / 2;
      if (fish.x < -40 || fish.x > W + 40 || fish.y < 0 || fish.y > H) {
        fish.x = fromLeft ? -length() * 0.6 : W + length() * 0.6;
        fish.y = H * 0.88;
        fish.heading = fromLeft ? 0 : Math.PI;
      }
      goal = { x: fromLeft ? W * 0.93 : W * 0.07, y: H * (0.82 + Math.random() * 0.1) };
      visitUntil = nextGoal = now + 7000;
      visitAt = now + 15000 + Math.random() * 7000;
    };

    const pickGoal = (now: number) => {
      const calm = now - lastMoved > 2500; // reading: keep to open water near the edges
      let pick = { x: Math.random() < 0.5 ? W * 0.05 : W * 0.95, y: H * (0.2 + Math.random() * 0.7) };
      for (let tries = 0; tries < 40; tries++) {
        const margin = calm && tries < 24;
        const side = Math.random() < 0.5 ? 0 : 1;
        const x = margin ? W * (side ? 1 - Math.random() * 0.18 : Math.random() * 0.18) : W * (0.04 + Math.random() * 0.92);
        const y = H * (0.16 + Math.random() * 0.76);
        if (inside(solid, x, y, 30) || (tries < 30 && inside(text, x, y, 24))) continue;
        pick = { x, y };
        break;
      }
      goal = pick;
      // it moves once in a while, not all the time
      nextGoal = now + (calm ? 5000 + Math.random() * 5000 : 2600 + Math.random() * 2600);
    };

    const onScroll = () => {
      const dy = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      lastMoved = performance.now();
      // carried by the water, then swims after the reader
      fish.y -= Math.max(-70, Math.min(70, dy * 0.45));
      goal = { x: goal.x, y: dy < 0 ? H * 0.2 : H * 0.78 };
      nextGoal = lastMoved + 1400;
    };

    const onPointer = (e: PointerEvent) => {
      lastMoved = performance.now();
      if (lastMoved < hiddenUntil) return;
      if (Math.hypot(e.clientX - fish.x, e.clientY - fish.y) > length() * 0.75) return;
      if (inside(solid, e.clientX, e.clientY)) return; // it is underneath something
      // caught? not quite: it darts off and hides for a while
      ripples.push({ x: fish.x, y: fish.y, born: lastMoved }, { x: fish.x, y: fish.y, born: lastMoved + 140 });
      fleeUntil = lastMoved + 650;
      hiddenUntil = lastMoved + 9000 + Math.random() * 4000;
      goal = { x: fish.x < e.clientX ? -200 : W + 200, y: fish.y + (fish.y < e.clientY ? -180 : 180) };
      nextGoal = hiddenUntil;
      window.dispatchEvent(new CustomEvent("goldfish:poke"));
    };

    // text the fish passes over sways like a floating leaf
    const shake = () => {
      const nose = { x: fish.x + Math.cos(fish.heading) * length() * 0.3, y: fish.y + Math.sin(fish.heading) * length() * 0.3 };
      if (nose.x < 0 || nose.y < 0 || nose.x > W || nose.y > H || inside(solid, nose.x, nose.y)) return;
      const hit = document.elementsFromPoint(nose.x, nose.y).find((el) => el.matches(READABLE));
      if (!hit || hit.classList.contains("leaf-sway")) return;
      hit.classList.add("leaf-sway");
      window.setTimeout(() => hit.classList.remove("leaf-sway"), 1300);
    };

    let frame = 0, prev = performance.now(), lightAt = 0;
    const step = (now: number) => {
      frame = requestAnimationFrame(step);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      if (document.hidden) return;
      if (now - lightAt > 66) {
        lightAt = now;
        drawLight(now / 1000);
      }

      // near the footer the fish sinks deeper into the sea, then surfaces and heads back up
      const sea = document.getElementById("sea");
      const seaTop = sea ? sea.getBoundingClientRect().top : Infinity;
      const atSea = seaTop < H * 0.55;
      if (atSea) seaSince ||= now;
      else seaSince = 0;
      const diving = atSea && now - seaSince < 9000;
      if (diving) {
        goal = { x: fish.x < W / 2 ? W * 0.06 : W * 0.94, y: H * 0.85 };
        nextGoal = now + 500;
      } else if (atSea && now - seaSince < 14000) {
        goal = { x: fish.x < W / 2 ? W * 0.12 : W * 0.88, y: Math.max(H * 0.12, seaTop - 120) };
        nextGoal = now + 500;
      }
      fish.depth += ((diving ? 1 : 0) - fish.depth) * dt * 1.2;
      window.__fishSide = fish.x < W / 2 ? "left" : "right";

      scan(now);
      if (now > visitAt && window.scrollY < H * 0.6 && now > hiddenUntil) visit(now);
      if (now > nextGoal) pickGoal(now);
      const dx = goal.x - fish.x, dy = goal.y - fish.y;
      const dist = Math.hypot(dx, dy);
      let diff = Math.atan2(dy, dx) - fish.heading;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      const fleeing = now < fleeUntil;
      const turnRate = Math.max(-1, Math.min(1, diff)) * (fleeing ? 7 : 1.9);
      // eased, so a change of direction is a curve and never a snap
      fish.spin += (turnRate - fish.spin) * Math.min(1, dt * (fleeing ? 12 : 3.2));
      fish.heading += fish.spin * dt;
      const calm = now - lastMoved > 2500;
      const want = fleeing ? 620 : Math.min(calm ? 110 : 210, (calm ? 20 : 34) + dist * 0.4);
      fish.speed += (want - fish.speed) * dt * 2.2;
      fish.x += Math.cos(fish.heading) * fish.speed * dt;
      fish.y += Math.sin(fish.heading) * fish.speed * dt;
      fish.swim += dt * (4.5 + fish.speed * 0.045);
      fish.turn += (-diff * 0.55 - fish.turn) * dt * 4;
      fish.turn = Math.max(-1, Math.min(1, fish.turn));

      const gone = now < hiddenUntil && !fleeing;
      fish.alpha += ((gone ? 0 : 1) - fish.alpha) * dt * (gone ? 6 : 1.5);
      if (!gone && hiddenUntil && now > hiddenUntil) {
        hiddenUntil = 0;
        fish.x = Math.random() < 0.5 ? -60 : W + 60;
        fish.y = H * (0.3 + Math.random() * 0.5);
        fish.heading = fish.x < 0 ? 0 : Math.PI;
        pickGoal(now);
      }

      if (now > nextRipple && fish.alpha > 0.8 && fish.speed > 60) {
        ripples.push({ x: fish.x - Math.cos(fish.heading) * length() * 0.5, y: fish.y - Math.sin(fish.heading) * length() * 0.5, born: now });
        nextRipple = now + 520;
      }
      if (now > nextShake && fish.alpha > 0.8 && fish.depth < 0.3) {
        shake();
        nextShake = now + 2600;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (let i = ripples.length - 1; i >= 0; i--) {
        const age = (now - ripples[i].born) / 1500;
        if (age > 1) { ripples.splice(i, 1); continue; }
        if (age < 0) continue;
        ctx.beginPath();
        ctx.arc(ripples[i].x, ripples[i].y, 6 + age * length() * 0.75, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(70,140,200,${(1 - age) * 0.22})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      // lets the words show through when it passes over them while someone reads
      const reading = now - lastMoved > 2500 && fish.x > W * 0.18 && fish.x < W * 0.82;
      drawGoldfish(ctx, {
        x: fish.x, y: fish.y, heading: fish.heading,
        length: length() * (1 - fish.depth * 0.35),
        swim: fish.swim, turn: fish.turn,
        alpha: Math.max(0, fish.alpha) * (1 - fish.depth * 0.55) * (reading ? 0.6 : 0.93),
      });
      passUnder(ctx, text, 0.55);
      // mostly under plain sections too; once in a while it is allowed faintly across them
      const roaming = now % 24000 > 17000 || now < visitUntil;
      passUnder(ctx, plain, roaming ? 0.35 : 1);
      passUnder(ctx, solid, 1);
    };

    window.addEventListener("resize", size);
    if (still) drawLight(0);
    else {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pointerdown", onPointer, { passive: true });
      frame = requestAnimationFrame(step);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", size);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return (
    <>
      <canvas ref={lightRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
      <canvas ref={fishRef} aria-hidden="true" data-goldfish className="pointer-events-none fixed inset-0 z-40 h-full w-full" />
    </>
  );
};

export default PondLife;
