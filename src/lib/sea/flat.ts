import waterUrl from "@/assets/sea/water.webp";
import shoreUrl from "@/assets/sea/shore.webp";
import canoeUrl from "@/assets/sea/canoe.webp";
import { boatLane, measureReach } from "./reach";

// The same sea and paddler for computers that cannot run the 3D one: drawn from snapshots of it.

const NAME = "Joseph";
const FRAME = { w: 420, h: 280, boat: 300, cols: 8 };

const sheet = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
};

// the snapshot beside its own reflections, so it repeats without a visible join
const mirrored = (img: HTMLImageElement) => {
  const w = img.naturalWidth, h = img.naturalHeight;
  const out = sheet(w * 2, h * 2);
  const c = out.getContext("2d")!;
  for (const [fx, fy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    c.save();
    c.translate(fx < 0 ? w * 2 : 0, fy < 0 ? h * 2 : 0);
    c.scale(fx, fy);
    c.drawImage(img, 0, 0);
    c.restore();
  }
  return out;
};

// the surf snapshot with its lower edge melting into the water
const feathered = (img: HTMLImageElement) => {
  const out = sheet(img.naturalWidth, img.naturalHeight);
  const c = out.getContext("2d")!;
  c.drawImage(img, 0, 0);
  const fade = c.createLinearGradient(0, out.height * 0.4, 0, out.height);
  fade.addColorStop(0, "rgba(0,0,0,1)");
  fade.addColorStop(1, "rgba(0,0,0,0)");
  c.globalCompositeOperation = "destination-in";
  c.fillStyle = fade;
  c.fillRect(0, 0, out.width, out.height);
  return out;
};

const foamPuff = () => {
  const out = sheet(64, 64);
  const c = out.getContext("2d")!;
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.45, "rgba(255,255,255,0.75)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
  return out;
};

const load = (src: string) => {
  const img = new Image();
  img.src = src;
  return img;
};

export const startFlatSea = (canvas: HTMLCanvasElement) => {
  const ctx = canvas.getContext("2d")!;
  const water = load(waterUrl), shore = load(shoreUrl), canoe = load(canoeUrl);
  const name = document.createElement("canvas");
  const layer = document.createElement("canvas");
  const lc = layer.getContext("2d")!;
  let W = 1, H = 1, above = 80, fontSize = 100, nameTop = 0;
  let letters: { left: number; right: number; stir: number }[] = [];
  const puff = foamPuff();
  let tile: HTMLCanvasElement | undefined, surf: HTMLCanvasElement | undefined;
  const rings: { x: number; y: number; age: number; size: number }[] = [];
  const boat = { x: 0, dir: 1, started: false };
  let clock = 2.1, lastCycle = 0, lane = 0, boatL = 150;

  const drawName = () => {
    name.width = Math.ceil(W);
    name.height = Math.ceil(H);
    const c = name.getContext("2d")!;
    const font = (px: number) => `700 ${px}px 'Playfair Display', Georgia, serif`;
    c.font = font(100);
    fontSize = (100 * (W - Math.max(20, W * 0.05))) / c.measureText(NAME).width;
    c.font = font(fontSize);
    const x = (W - c.measureText(NAME).width) / 2;
    const baseline = H - fontSize * 0.26;
    nameTop = baseline - fontSize * 0.75;
    letters = [...NAME].map((ch, i) => {
      const left = x + c.measureText(NAME.slice(0, i)).width;
      return { left, right: left + c.measureText(ch).width, stir: letters[i]?.stir ?? 0 };
    });
    c.fillStyle = "#3b6f97";
    c.fillText(NAME, x, baseline);
  };

  const layout = (force = false) => {
    const reach = measureReach(canvas);
    if (reach !== above) {
      above = reach;
      canvas.style.top = `${-above}px`;
      canvas.style.height = `calc(100% + ${above}px)`;
    }
    const r = canvas.getBoundingClientRect();
    if (!force && Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1) return;
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    canvas.width = W;
    canvas.height = H;
    drawName();
  };

  const frame = (dt: number) => {
    clock += dt;
    ctx.clearRect(0, 0, W, H);

    // water: two copies sliding across each other so the surface keeps moving
    const top = above + 14;
    ctx.fillStyle = "#d3e7f5";
    ctx.fillRect(0, top, W, H - top);
    if (water.complete && water.naturalWidth) {
      tile ??= mirrored(water);
      const pattern = ctx.createPattern(tile, "repeat")!;
      for (const [alpha, sx, sy] of [[1, 9, 3], [0.45, -14, 7]] as const) {
        ctx.save();
        ctx.globalAlpha = alpha;
        const ox = (clock * sx) % tile.width;
        const oy = Math.sin(clock * 0.5 + sy) * sy + (alpha < 1 ? 310 : 0);
        ctx.translate(ox, oy);
        ctx.fillStyle = pattern;
        ctx.fillRect(-ox, top - oy, W, H - top);
        ctx.restore();
      }
    }

    // the water thins out toward the beach, so it has no straight edge
    const thin = ctx.createLinearGradient(0, top, 0, top + 130);
    thin.addColorStop(0, "rgba(0,0,0,0)");
    thin.addColorStop(1, "rgba(0,0,0,1)");
    ctx.globalCompositeOperation = "destination-in";
    ctx.fillStyle = thin;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";

    // surf: the wave runs up quickly to the end of the page and drains back slowly
    if (shore.complete && shore.naturalWidth) {
      const c = (clock / 7.5) % 1;
      const smooth = (k: number) => k * k * (3 - 2 * k);
      const run = c < 0.34 ? smooth(c / 0.34) : 1 - smooth((c - 0.34) / 0.66);
      const edge = (above + 26) * (1 - run) + 9 * run;
      const sway = Math.sin(clock * 0.6) * 14;
      // the foam line sits about 25px down the snapshot
      surf ??= feathered(shore);
      ctx.drawImage(surf, -20 + sway, edge - 25, W + 40, surf.height);
    }

    // the name under the surface, bent slice by slice
    layer.width = name.width;
    layer.height = name.height;
    const slice = Math.max(3, Math.round(fontSize / 70));
    for (let y = Math.max(0, Math.floor(nameTop - fontSize * 0.2)); y < H; y += slice) {
      const shift = Math.sin(y * 0.07 + clock * 2.1) * fontSize * 0.008;
      lc.drawImage(name, 0, y, W, slice, shift, y, W, slice);
    }
    ctx.globalAlpha = 0.38;
    for (const [i, l] of letters.entries()) {
      const pad = fontSize * 0.06;
      const sx = Math.max(0, l.left - (i ? 0 : pad));
      const sw = l.right - l.left + (i === 0 || i === letters.length - 1 ? pad : 0);
      ctx.save();
      ctx.translate((l.left + l.right) / 2 + Math.sin(clock * 9 + i) * l.stir * 6, Math.sin(clock * 7 + i * 2) * l.stir * fontSize * 0.035);
      ctx.translate(0, H - fontSize * 0.6);
      ctx.rotate(Math.sin(clock * 5 + i) * l.stir * 0.1);
      ctx.translate(-(l.left + l.right) / 2, -(H - fontSize * 0.6));
      ctx.drawImage(layer, sx, 0, sw, H, sx, 0, sw, H);
      ctx.restore();
    }
    ctx.globalAlpha = 1;

    // the paddler
    const L = (boatL = Math.max(150, Math.min(540, W * 0.24)));
    const wanted = boatLane(canvas, nameTop + fontSize * 0.34, L);
    lane = boat.started ? lane + (wanted - lane) * Math.min(1, dt * 2.5) : wanted;
    const boatY = (x: number) => lane + Math.sin((x / W) * Math.PI * 2.2) * Math.min(fontSize * 0.09, boatL * 0.1);
    if (!boat.started) {
      boat.dir = window.__fishSide === "right" ? -1 : 1;
      boat.x = boat.dir === 1 ? -L * 0.1 : W + L * 0.1;
      boat.started = true;
    }
    const stroke = (clock * 2.1) / (Math.PI * 2);
    const cycle = stroke % 1;
    const side = Math.floor(stroke / 3) % 2;
    boat.x += boat.dir * Math.max(48, W * 0.06) * (cycle < 0.6 ? 1.25 : 0.65) * dt;
    if (boat.dir === 1 ? boat.x > W + L * 0.8 : boat.x < -L * 0.8) boat.dir *= -1;
    const y = boatY(boat.x);
    if (cycle < lastCycle) rings.push({ x: boat.x + boat.dir * L * 0.18, y: y + (side ? 1 : -1) * L * 0.16, age: 0, size: L * 0.2 });
    lastCycle = cycle;

    // wake: soft churned foam spreading behind the stern, then rings from the blade
    for (const side2 of [1, -1]) {
      for (let k = 0; k < 60; k++) {
        const back = L * (0.44 + k * 0.034);
        const noise = Math.sin(k * 12.9 + side2 * 3 + Math.floor(clock * 6) * 0.4);
        const jitter = noise * L * 0.012;
        const px = boat.x - boat.dir * back + jitter * 2;
        const py = y + side2 * (L * 0.05 + k * L * 0.0068) + jitter * 1.6;
        ctx.globalAlpha = 0.34 * (1 - k / 60);
        const r = L * (0.024 + k * 0.0009) * (1 + 0.35 * Math.sin(k * 7.3));
        ctx.drawImage(puff, px - r * 2, py - r, r * 4, r * 2);
      }
    }
    ctx.globalAlpha = 1;
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i];
      r.age += dt;
      const k = r.age / 1.6;
      if (k > 1) { rings.splice(i, 1); continue; }
      for (const [grow, colour] of [[1, `rgba(95,150,192,${(1 - k) * 0.45})`], [0.72, `rgba(255,255,255,${1 - k})`]] as const) {
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, 4 + k * r.size * grow, (4 + k * r.size * grow) * 0.7, 0, 0, Math.PI * 2);
        ctx.strokeStyle = colour;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    }

    // shadow, then the canoe itself
    const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, L * 0.55);
    shade.addColorStop(0, "rgba(20,55,85,0.32)");
    shade.addColorStop(1, "rgba(20,55,85,0)");
    ctx.save();
    ctx.translate(boat.x + L * 0.03, y + L * 0.09);
    ctx.scale(1, 0.2);
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.arc(0, 0, L * 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (canoe.complete && canoe.naturalWidth) {
      const i = side * 24 + Math.floor(cycle * 24);
      const k = L / FRAME.boat;
      ctx.save();
      ctx.translate(boat.x, y + Math.sin(clock * 1.7) * 2);
      ctx.scale(boat.dir, 1);
      ctx.drawImage(canoe, (i % FRAME.cols) * FRAME.w, Math.floor(i / FRAME.cols) * FRAME.h, FRAME.w, FRAME.h, (-FRAME.w / 2) * k, (-FRAME.h / 2) * k, FRAME.w * k, FRAME.h * k);
      ctx.restore();
    }

    for (const l of letters) {
      if (Math.abs(boat.x - (l.left + l.right) / 2) < (l.right - l.left) / 2 + L * 0.14) l.stir = Math.min(1, l.stir + dt * 3.2);
      l.stir *= Math.exp(-dt * 1.15);
    }
  };

  let raf = 0, prev = performance.now(), visible = false;
  const step = (now: number) => {
    raf = requestAnimationFrame(step);
    if (!visible || document.hidden) { prev = now; return; }
    if (now - prev < 30) return; // about thirty frames a second is plenty here
    const dt = Math.min(0.08, (now - prev) / 1000);
    prev = now;
    frame(dt);
  };
  const repaint = (force = false) => { layout(force); frame(0); };

  repaint(true);
  [water, shore, canoe].forEach((img) => (img.onload = () => frame(0)));
  void document.fonts?.load("700 100px 'Playfair Display'").then(() => repaint(true)).catch(() => undefined);
  const resize = new ResizeObserver(() => repaint());
  resize.observe(canvas.parentElement!);
  if (canvas.parentElement!.previousElementSibling) resize.observe(canvas.parentElement!.previousElementSibling);
  const recheck = window.setInterval(() => visible && layout(), 1200);
  const seen = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) boat.started = false;
    visible = e.isIntersecting;
    if (visible) layout();
  });
  seen.observe(canvas);
  raf = requestAnimationFrame(step);

  return () => {
    cancelAnimationFrame(raf);
    window.clearInterval(recheck);
    resize.disconnect();
    seen.disconnect();
  };
};
