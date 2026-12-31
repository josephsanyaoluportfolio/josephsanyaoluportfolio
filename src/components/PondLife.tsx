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
      if (!scanAt || (now - scanAt > 2000 && now - lastMoved > 250) || now - scanAt > 8000) {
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

    // ---- places it keeps right away from: the canoe, and Joseph's caricature ----
    const length = () => Math.max(50, Math.min(96, W * 0.055));
    let keep: Box[] = [];
    const keepClear = () => {
      keep = [];
      const gap = length() * 0.8;
      const sea = document.getElementById("sea");
      const canoe = sea?.dataset.canoe?.split(",").map(Number);
      if (sea && canoe) {
        const r = sea.getBoundingClientRect();
        const [x, y, L] = canoe;
        keep.push({ x: r.left + x - L * 0.65 - gap, y: r.top + y - L * 0.45 - gap, w: L * 1.3 + gap * 2, h: L * 0.9 + gap * 2, r: gap });
      }
      const me = document.querySelector("[data-caricature]")?.getBoundingClientRect();
      if (me && me.bottom > -gap && me.top < H) {
        // phones and tablets: nothing at all from just below the feet upwards
        if (W < 1024) keep.push({ x: 0, y: -H, w: W, h: H + me.bottom + 12, r: 0 });
        else keep.push({ x: me.left - gap, y: me.top - gap, w: me.width + gap * 2, h: me.height + gap * 1.5, r: gap });
      }
    };

    // ---- the fish ----
    const fish = { x: -80, y: H * 0.86, heading: 0, spin: 0, speed: 60, swim: 0, turn: 0, alpha: 1, depth: 0 };
    let goal = { x: W * 0.85, y: H * 0.6 };
    let nextGoal = 0, hiddenUntil = 0, fleeUntil = 0, lastScroll = window.scrollY, lastMoved = performance.now();
    let seaSince = 0, nextRipple = 0, nextShake = 0, carried = 0, veil = 1;
    const ripples: { x: number; y: number; born: number }[] = [];
    // at the top of a page the fish calls by every so often, low down, so it is noticed
    let visitAt = performance.now() + 1500, visitUntil = 0;
    const visit = (now: number) => {
      // where it can swim on the first screen: on phones, only below the caricature's feet
      const me = document.querySelector("[data-caricature]")?.getBoundingClientRect();
      const floor = me && W < 1024 ? (me.bottom + 12 + length() * 0.5) / H : 0;
      if (floor > 0.95) return void (visitAt = now + 1000); // no room yet; try again after a scroll
      const low = Math.max(floor, 0.82);
      const fromLeft = fish.x < W / 2;
      if (fish.x < -40 || fish.x > W + 40 || fish.y < 0 || fish.y > H) {
        fish.x = fromLeft ? -length() * 0.6 : W + length() * 0.6;
        fish.y = H * Math.max(low, 0.88);
        fish.heading = fromLeft ? 0 : Math.PI;
      }
      goal = { x: fromLeft ? W * 0.93 : W * 0.07, y: H * (low + Math.random() * Math.max(0, 0.95 - low)) };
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
        if (inside(keep, x, y) || inside(solid, x, y, 30) || (tries < 30 && inside(text, x, y, 24))) continue;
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
      // nudged by the water, but it stays on screen and carries on swimming
      carried = Math.max(-90, Math.min(90, carried - dy * 0.18));
    };

    const onPointer = (e: MouseEvent) => {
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
      keepClear();
      if (now > visitAt && window.scrollY < H * 0.6 && now > hiddenUntil) visit(now);
      if (now > nextGoal || Math.hypot(goal.x - fish.x, goal.y - fish.y) < 40 || (inside(keep, goal.x, goal.y) && !inside(keep, fish.x, fish.y))) pickGoal(now);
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
      // while the page is moving it keeps up a steady stroke, so it never seems stuck
      const want = fleeing ? 620 : Math.min(calm ? 110 : 210, (calm ? 34 : 95) + dist * 0.4);
      fish.speed += (want - fish.speed) * dt * 2.2;
      fish.x += Math.cos(fish.heading) * fish.speed * dt;
      fish.y += Math.sin(fish.heading) * fish.speed * dt;
      const drift = carried * Math.min(1, dt * 6);
      carried -= drift;
      fish.y += drift;
      // never dragged far out of sight, so there is nothing to catch up on
      if (now > hiddenUntil) {
        fish.x = Math.max(-120, Math.min(W + 120, fish.x));
        fish.y = Math.max(-60, Math.min(H + 60, fish.y));
      }
      // near the canoe or the caricature it slips under, and surfaces somewhere else
      const near = inside(keep, fish.x, fish.y, length() * 0.3);
      veil += ((near ? 0 : 1) - veil) * Math.min(1, dt * (near ? 9 : 2));
      if (near && veil < 0.05 && now > hiddenUntil) {
        for (let tries = 0; tries < 30; tries++) {
          const x = Math.random() < 0.5 ? -length() * 0.6 : W + length() * 0.6;
          const y = H * (0.08 + Math.random() * 0.86);
          if (inside(keep, x, y, length())) continue;
          fish.x = x;
          fish.y = y;
          fish.heading = x < 0 ? 0 : Math.PI;
          fish.spin = 0;
          pickGoal(now);
          break;
        }
      }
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
        alpha: Math.max(0, fish.alpha) * veil * (1 - fish.depth * 0.55) * (reading ? 0.6 : 0.93),
      });
      passUnder(ctx, text, 0.55);
      // mostly under plain sections too; once in a while it is allowed faintly across them
      const roaming = now % 24000 > 17000 || now < visitUntil;
      passUnder(ctx, plain, roaming ? 0.35 : 1);
      passUnder(ctx, solid, 1);
      passUnder(ctx, keep, 1);
    };

    window.addEventListener("resize", size);
    if (still) drawLight(0);
    else {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("click", onPointer, { passive: true });
      frame = requestAnimationFrame(step);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", size);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("click", onPointer);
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
