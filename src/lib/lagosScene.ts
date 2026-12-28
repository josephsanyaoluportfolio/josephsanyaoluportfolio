/**
 * Drone-style view of a Lagos lagoon bridge, drawn on canvas.
 * Traffic stays on the deck, boats stay on the water, and nothing overlaps:
 * each road lane shares one speed, and each water channel holds one boat.
 */
type Ctx = CanvasRenderingContext2D;
type Kind = "danfo" | "molue" | "brt" | "sedan" | "suv" | "luxury" | "bike";
type BoatKind = "ferry" | "canoe" | "ship" | "speed";

interface Vehicle { kind: Kind; x: number; color: string }
interface Lane { dir: 1 | -1; speed: number; y: number; list: Vehicle[]; step: number; gap: number }
interface Boat { kind: BoatKind; x: number; dir: 1 | -1 }
interface Channel { y: number; scale: number; boat: Boat | null; wait: number; kinds: BoatKind[] }
interface Walker { x: number; v: number; shirt: string; phase: number }

const LENGTH: Record<Kind, number> = { danfo: 78, molue: 112, brt: 150, sedan: 62, suv: 66, luxury: 74, bike: 30 };

// Order of arrival, written like a real mix rather than a parade
const PATTERNS: [Kind, number][][] = [
  [["molue", 150], ["sedan", 34], ["bike", 190], ["brt", 22], ["brt", 210], ["danfo", 120], ["luxury", 260], ["bike", 28], ["suv", 170]],
  [["danfo", 200], ["suv", 40], ["sedan", 160], ["bike", 240], ["brt", 130], ["luxury", 30], ["bike", 220], ["molue", 180]],
];
const CAR_COLORS = ["#d9dde1", "#2c3440", "#8c2f2a", "#f4f4f2", "#355c7d", "#6b7075"];

const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`;
};
const rand = (seed: number) => {
  const s = Math.sin(seed * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

export class LagosScene {
  private w = 0;
  private h = 0;
  private s = 1;
  private t = 0;
  private lanes: Lane[] = [];
  private channels: Channel[] = [];
  private walkers: Walker[] = [];
  /** 0 = day, 1 = night */
  night = 0;

  resize(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.s = Math.min(1.15, Math.max(0.62, Math.min(h / 560, w / 620)));
    const W = w / this.s;
    this.lanes = [
      { dir: -1, speed: 46, y: 0.405, list: [], step: 0, gap: 0 },
      { dir: 1, speed: 56, y: 0.485, list: [], step: 3, gap: 0 },
    ];
    // Fill the road so the first frame already has traffic
    this.lanes.forEach((lane, li) => {
      let x = 40 + li * 130;
      while (x < W) {
        const [kind, gap] = PATTERNS[li][lane.step % PATTERNS[li].length];
        lane.step++;
        lane.list.push(this.vehicle(kind, x, lane.step));
        x += LENGTH[kind] + gap * 1.35;
      }
    });
    this.channels = [
      { y: 0.665, scale: 0.55, boat: { kind: "ship", x: W * 0.16, dir: 1 }, wait: 0, kinds: ["ship", "ferry"] },
      { y: 0.775, scale: 0.8, boat: { kind: "ferry", x: W * 0.72, dir: -1 }, wait: 0, kinds: ["ferry", "speed"] },
      { y: 0.9, scale: 1.05, boat: { kind: "canoe", x: W * 0.36, dir: 1 }, wait: 0, kinds: ["canoe", "speed", "canoe"] },
    ];
    const shirts = ["#e8b23a", "#2f6f73", "#c4473a", "#f2efe8", "#3d4f8a"];
    this.walkers = shirts.map((shirt, i) => ({
      x: (W * (i + 0.5)) / shirts.length + rand(i) * 60,
      v: (i % 2 ? -1 : 1) * (9 + rand(i + 9) * 7),
      shirt,
      phase: rand(i + 3) * 6,
    }));
  }

  private vehicle(kind: Kind, x: number, n: number): Vehicle {
    const color = kind === "luxury" ? "#111418" : CAR_COLORS[n % CAR_COLORS.length];
    return { kind, x, color };
  }

  update(dt: number) {
    this.t += dt;
    const W = this.w / this.s;
    this.lanes.forEach((lane, li) => {
      lane.list.forEach((v) => (v.x += lane.speed * lane.dir * dt));
      lane.list = lane.list.filter((v) => (lane.dir === 1 ? v.x < W + 40 : v.x + LENGTH[v.kind] > -40));
      const [kind, gap] = PATTERNS[li][lane.step % PATTERNS[li].length];
      const len = LENGTH[kind];
      const clear = lane.list.every((v) =>
        lane.dir === 1 ? v.x >= -40 + lane.gap : v.x + LENGTH[v.kind] <= W + 40 - lane.gap,
      );
      if (clear) {
        lane.list.push(this.vehicle(kind, lane.dir === 1 ? -40 - len : W + 40, lane.step));
        lane.step++;
        lane.gap = gap * 1.35;
      }
    });
    this.channels.forEach((c, i) => {
      if (c.boat) {
        const speed = { ferry: 26, canoe: 13, ship: 9, speed: 62 }[c.boat.kind];
        c.boat.x += speed * c.boat.dir * dt;
        if (c.boat.x < -200 || c.boat.x > W + 200) {
          c.boat = null;
          c.wait = 3 + rand(this.t + i) * 14;
        }
      } else if (this.night < 0.3) {
        // No new boats set out after dark
        c.wait -= dt;
        if (c.wait <= 0) {
          const r = rand(this.t * 3 + i);
          const dir = r > 0.5 ? 1 : -1;
          c.boat = { kind: c.kinds[Math.floor(r * 97) % c.kinds.length], x: dir === 1 ? -180 : W + 180, dir };
        }
      }
    });
    this.walkers.forEach((p) => {
      p.x += p.v * dt;
      if (p.x > W + 12) p.x = -12;
      if (p.x < -12) p.x = W + 12;
    });
  }

  draw(ctx: Ctx) {
    const { w, h, night: n } = this;
    const horizon = h * 0.24;
    this.drawSky(ctx, horizon);
    this.drawCity(ctx, horizon);
    this.drawWater(ctx, horizon);
    this.drawPillars(ctx);
    this.drawDeck(ctx);
    this.drawLamps(ctx, h * 0.355, false);
    this.drawTraffic(ctx, this.lanes[0]);
    this.drawTraffic(ctx, this.lanes[1]);
    this.drawWalkers(ctx);
    this.drawRailing(ctx, h * 0.545);
    this.drawLamps(ctx, h * 0.545, true);
    // Boats head in as it gets dark
    ctx.globalAlpha = Math.max(0, 1 - n * 1.15);
    this.channels.forEach((c) => c.boat && this.drawBoat(ctx, c, c.boat));
    ctx.globalAlpha = 1;
    if (n > 0.01) {
      ctx.fillStyle = `rgba(2,6,18,${0.16 * n})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  private drawSky(ctx: Ctx, horizon: number) {
    const { w, night: n } = this;
    const g = ctx.createLinearGradient(0, 0, 0, horizon);
    g.addColorStop(0, mix("#8fb4cf", "#02040b", n));
    g.addColorStop(1, mix("#f3d9b8", "#0b1430", n));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, horizon + 1);
    const sx = w * 0.78, sy = horizon * 0.42;
    const glow = ctx.createRadialGradient(sx, sy, 2, sx, sy, 90);
    glow.addColorStop(0, n < 0.5 ? "rgba(255,244,214,.95)" : "rgba(220,230,255,.35)");
    glow.addColorStop(1, "rgba(255,230,190,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(sx - 90, sy - 90, 180, 180);
    ctx.fillStyle = n < 0.5 ? "#fff3d1" : "#e8edf8";
    ctx.beginPath();
    ctx.arc(sx, sy, 9, 0, 7);
    ctx.fill();
    if (n > 0.3) {
      ctx.fillStyle = `rgba(255,255,255,${n * 0.75})`;
      for (let i = 0; i < 70; i++) ctx.fillRect(rand(i) * w, rand(i + 71) * horizon * 0.7, 1.3, 1.3);
    }
  }

  private drawCity(ctx: Ctx, horizon: number) {
    const { w, night: n, s } = this;
    [0, 1].forEach((layer) => {
      let x = -10;
      let i = layer * 500;
      while (x < w) {
        const bw = (10 + rand(i) * 24) * s;
        const tall = rand(i + 2) > 0.9 ? 1.9 : 1;
        const bh = (12 + rand(i + 1) * (layer ? 30 : 48)) * s * tall;
        ctx.fillStyle = layer ? mix("#7f8c9a", "#070c1a", n) : mix("#a9b4bf", "#0a1122", n);
        ctx.fillRect(x, horizon - bh, bw, bh);
        if (n > 0.3) {
          for (let k = 0; k < bh / 7; k++) {
            if (rand(i * 7 + k) > 0.62) {
              ctx.fillStyle = `rgba(255,214,140,${n * 0.85})`;
              ctx.fillRect(x + rand(i + k * 3) * (bw - 3), horizon - bh + 3 + k * 7, 2, 2);
            }
          }
        }
        x += bw + rand(i + 4) * 6;
        i++;
      }
    });
    ctx.fillStyle = mix("#5f6f63", "#050a12", n);
    ctx.fillRect(0, horizon - 3, w, 4);
  }

  private drawWater(ctx: Ctx, horizon: number) {
    const { w, h, night: n, s, t } = this;
    const g = ctx.createLinearGradient(0, horizon, 0, h);
    g.addColorStop(0, mix("#b9bcb2", "#0a1228", n));
    g.addColorStop(0.45, mix("#6f8c94", "#060c1c", n));
    g.addColorStop(1, mix("#2f4f5c", "#01040c", n));
    ctx.fillStyle = g;
    ctx.fillRect(0, horizon, w, h - horizon);
    // Moving swell and glints, finer in the distance
    for (let row = 0; row < 46; row++) {
      const d = row / 45;
      const y = horizon + 3 + Math.pow(d, 1.25) * (h - horizon);
      const len = (10 + d * 42) * s;
      const gap = len * 1.9;
      const drift = t * (6 + d * 18) * (row % 2 ? 1 : -1);
      ctx.lineWidth = 0.8 + d * 1.6;
      for (let x = -gap; x < w + gap; x += gap) {
        const px = ((x + rand(row) * gap + drift) % (w + gap * 2) + w + gap * 2) % (w + gap * 2) - gap;
        const bob = Math.sin(t * 1.7 + row * 1.9 + x * 0.03) * (0.6 + d * 2.6);
        const light = Math.sin(t * 2 + x * 0.11 + row) > 0;
        ctx.strokeStyle = light
          ? `rgba(226,238,236,${(0.3 - n * 0.22) * (0.5 + d * 0.5)})`
          : `rgba(8,30,42,${0.24})`;
        ctx.beginPath();
        ctx.moveTo(px, y + bob);
        ctx.quadraticCurveTo(px + len / 2, y + bob - 1 - d * 3, px + len, y + bob);
        ctx.stroke();
      }
    }
  }

  private pillarXs() {
    const step = 150 * this.s;
    const xs: number[] = [];
    for (let x = step * 0.35; x < this.w + step; x += step) xs.push(x);
    return xs;
  }

  private drawPillars(ctx: Ctx) {
    const { h, s, t, night: n } = this;
    const top = h * 0.55, base = h * 0.615;
    this.pillarXs().forEach((x) => {
      // Reflection breaks up with the waves
      for (let i = 0; i < 11; i++) {
        const y = base + i * 5 * s;
        ctx.fillStyle = `rgba(14,26,34,${0.3 * (1 - i / 11)})`;
        ctx.fillRect(x - 9 * s + Math.sin(t * 2.2 + i + x) * 3, y, 18 * s, 2.5 * s);
      }
      ctx.fillStyle = mix("#8d8a83", "#171c29", n);
      ctx.fillRect(x - 9 * s, top, 18 * s, base - top);
      ctx.fillStyle = mix("#6d6b66", "#0c101a", n);
      ctx.fillRect(x + 2 * s, top, 7 * s, base - top);
      // Foam at the waterline
      ctx.strokeStyle = `rgba(235,244,242,${0.55 - n * 0.35})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(x, base, (13 + Math.sin(t * 3 + x) * 3) * s, 3 * s, 0, 0, Math.PI);
      ctx.stroke();
    });
  }

  private drawDeck(ctx: Ctx) {
    const { w, h, night: n, s } = this;
    const band = (from: number, to: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(0, h * from, w, h * (to - from) + 0.6);
    };
    band(0.355, 0.367, mix("#d6d0c4", "#242a39", n)); // far walkway
    band(0.367, 0.505, mix("#5d6066", "#151a27", n)); // road
    band(0.505, 0.545, mix("#cfc8ba", "#222838", n)); // near walkway
    band(0.545, 0.57, mix("#aaa397", "#10141f", n)); // deck edge
    ctx.fillStyle = mix("#f1ede2", "#666f80", n);
    for (let x = 0; x < w; x += 46 * s) ctx.fillRect(x, h * 0.436, 24 * s, 2);
    ctx.fillStyle = mix("#e0b23c", "#6e5a25", n);
    ctx.fillRect(0, h * 0.369, w, 1.5);
    ctx.fillRect(0, h * 0.501, w, 1.5);
  }

  private drawRailing(ctx: Ctx, y: number) {
    const { w, s, night: n } = this;
    ctx.fillStyle = mix("#7d776d", "#2b3142", n);
    ctx.fillRect(0, y - 8 * s, w, 2);
    for (let x = 0; x < w; x += 14 * s) ctx.fillRect(x, y - 8 * s, 1.4, 8 * s);
  }

  private drawLamps(ctx: Ctx, y: number, near: boolean) {
    const { h, s, t, night: n } = this;
    const step = 190 * s;
    const tall = (near ? 58 : 44) * s;
    for (let x = near ? step * 0.2 : step * 0.7; x < this.w + step; x += step) {
      ctx.strokeStyle = mix("#59606b", "#3a4256", n);
      ctx.lineWidth = 2 * s;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - tall);
      ctx.lineTo(x + 10 * s, y - tall - 2 * s);
      ctx.stroke();
      if (n < 0.05) continue;
      const lx = x + 11 * s, ly = y - tall;
      const glow = ctx.createRadialGradient(lx, ly, 1, lx, ly, 34 * s);
      glow.addColorStop(0, `rgba(255,222,150,${0.95 * n})`);
      glow.addColorStop(1, "rgba(255,200,110,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(lx - 34 * s, ly - 34 * s, 68 * s, 68 * s);
      ctx.fillStyle = `rgba(255,205,120,${0.09 * n})`;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + 34 * s, y);
      ctx.lineTo(lx - 34 * s, y);
      ctx.fill();
      if (near) {
        // Light falling on the lagoon
        for (let i = 0; i < 18; i++) {
          const ry = h * 0.62 + i * 6 * s;
          const rw = (12 - i * 0.45 + Math.sin(t * 3 + i * 2 + x) * 4) * s;
          ctx.fillStyle = `rgba(255,196,104,${0.36 * n * (1 - i / 18)})`;
          ctx.fillRect(lx - rw / 2 + Math.sin(t * 1.8 + i) * 3, ry, rw, 2);
        }
      }
    }
  }

  private drawTraffic(ctx: Ctx, lane: Lane) {
    const y = lane.y * this.h + 8 * this.s;
    lane.list.forEach((v) => this.drawVehicle(ctx, v, v.x * this.s, y, lane.dir));
  }

  private drawVehicle(ctx: Ctx, v: Vehicle, x: number, y: number, dir: 1 | -1) {
    const { s, night: n } = this;
    const L = LENGTH[v.kind];
    ctx.save();
    ctx.translate(x + (L * s) / 2, y);
    ctx.scale(dir * s, s);
    ctx.translate(-L / 2, 0);
    const box = (bx: number, by: number, bw: number, bh: number, color: string, r = 3) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, r);
      ctx.fill();
    };
    const wheel = (wx: number, r = 6) => {
      ctx.fillStyle = "#101216";
      ctx.beginPath();
      ctx.arc(wx, -1, r, 0, 7);
      ctx.fill();
      ctx.fillStyle = "#aeb4bb";
      ctx.beginPath();
      ctx.arc(wx, -1, r * 0.36, 0, 7);
      ctx.fill();
    };
    const glass = n > 0.5 ? "#f1d79a" : "#a9c6d6";
    ctx.fillStyle = "rgba(0,0,0,.28)";
    ctx.beginPath();
    ctx.ellipse(L / 2, 3, L / 2 + 4, 4.5, 0, 0, 7);
    ctx.fill();

    if (v.kind === "bike") {
      wheel(4, 5.5);
      wheel(26, 5.5);
      box(5, -11, 20, 6, "#20252d");
      box(0, -25, 11, 12, "#e2571e", 2); // dispatch box
      box(13, -24, 7, 13, "#2d5da8");
      ctx.fillStyle = "#d8d8d8";
      ctx.beginPath();
      ctx.arc(18, -28, 4.6, 0, 7);
      ctx.fill();
    } else if (v.kind === "brt" || v.kind === "molue" || v.kind === "danfo") {
      const H = v.kind === "danfo" ? 27 : 33;
      const body = v.kind === "brt" ? "#1f66c2" : v.kind === "molue" ? "#b4352a" : "#f2b90f";
      box(3, -H - 9, L - 9, 8, mix(body.length === 7 ? body : "#888888", "#ffffff", 0.3), 3); // roof seen from above
      box(0, -H - 3, L, H, body, v.kind === "brt" ? 7 : 4);
      for (let gx = 6; gx < L - 16; gx += 14) box(gx, -H + 2, 11, v.kind === "molue" ? 9 : 11, glass, 1);
      box(L - 11, -H + 1, 9, 14, glass, 2);
      if (v.kind === "danfo") {
        box(1, -12, L - 2, 2, "#15161a", 0);
        box(1, -8, L - 2, 2, "#15161a", 0);
      }
      if (v.kind === "molue") box(2, -13, L - 4, 3, "#e9dcc3", 0);
      if (v.kind === "brt") box(2, -12, L - 4, 3, "#f4f7fb", 0);
      wheel(15);
      if (v.kind !== "danfo") wheel(29);
      wheel(L - 16);
    } else {
      const suv = v.kind === "suv";
      ctx.fillStyle = v.color;
      ctx.beginPath();
      const roof = suv ? -27 : -24;
      ctx.moveTo(L * 0.14, -13);
      ctx.lineTo(L * (suv ? 0.18 : 0.3), roof);
      ctx.lineTo(L * 0.66, roof);
      ctx.lineTo(L * 0.82, -13);
      ctx.fill();
      ctx.fillStyle = glass;
      ctx.beginPath();
      ctx.moveTo(L * 0.23, -14);
      ctx.lineTo(L * (suv ? 0.25 : 0.33), roof + 3);
      ctx.lineTo(L * 0.63, roof + 3);
      ctx.lineTo(L * 0.74, -14);
      ctx.fill();
      box(L * 0.48, roof + 2, 2, 11, v.color, 0);
      box(0, -15, L, 13, v.color, 6);
      box(3, -15, L - 8, 2, "rgba(255,255,255,.35)", 1);
      if (v.kind === "luxury") box(4, -8, L - 8, 1.4, "#c9a86a", 0);
      wheel(13);
      wheel(L - 13);
    }
    if (n > 0.3) {
      const beam = ctx.createLinearGradient(L, 0, L + 46, 0);
      beam.addColorStop(0, `rgba(255,238,185,${0.55 * n})`);
      beam.addColorStop(1, "rgba(255,238,185,0)");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(L - 1, -10);
      ctx.lineTo(L + 46, -16);
      ctx.lineTo(L + 46, 3);
      ctx.fill();
      box(L - 3, -12, 3, 4, "#fff3c4", 1);
      box(0, -12, 3, 4, "#ff3b30", 1);
    }
    ctx.restore();
  }

  private drawWalkers(ctx: Ctx) {
    const { h, s, t, night: n } = this;
    const y = h * 0.533;
    this.walkers.forEach((p) => {
      const x = p.x * s;
      const swing = Math.sin(t * 7 + p.phase) * 3.5;
      ctx.strokeStyle = mix("#23262d", "#05070c", n);
      ctx.lineWidth = 2 * s;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x, y - 9 * s);
      ctx.lineTo(x - swing * s, y);
      ctx.moveTo(x, y - 9 * s);
      ctx.lineTo(x + swing * s, y);
      ctx.stroke();
      ctx.strokeStyle = mix(p.shirt, "#141a28", n * 0.55);
      ctx.lineWidth = 5 * s;
      ctx.beginPath();
      ctx.moveTo(x, y - 9 * s);
      ctx.lineTo(x, y - 17 * s);
      ctx.stroke();
      ctx.fillStyle = mix("#6b4330", "#241710", n);
      ctx.beginPath();
      ctx.arc(x, y - 22 * s, 3 * s, 0, 7);
      ctx.fill();
    });
  }

  private drawBoat(ctx: Ctx, c: Channel, b: Boat) {
    const { h, s, t, night: n } = this;
    const k = s * c.scale;
    const bob = Math.sin(t * 2 + c.y * 30) * 2.2 * k;
    const x = b.x * s, y = c.y * h + bob;
    const len = { ferry: 104, canoe: 66, ship: 170, speed: 58 }[b.kind];
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(b.dir * k, k);
    // Wake and spray behind the stern
    const fast = b.kind === "speed" ? 1.8 : b.kind === "canoe" ? 0.55 : 1;
    for (let i = 0; i < 16; i++) {
      const a = 1 - i / 16;
      ctx.strokeStyle = `rgba(232,244,242,${0.6 * a * (1 - n * 0.6)})`;
      ctx.lineWidth = 1.6;
      const wx = -len / 2 - i * 9 * fast;
      const spread = 3 + i * 1.3 + Math.sin(t * 6 + i) * 1.5;
      ctx.beginPath();
      ctx.moveTo(wx, spread);
      ctx.lineTo(wx - 8, spread + 1);
      ctx.moveTo(wx, -spread * 0.25 + 6);
      ctx.lineTo(wx - 6, -spread * 0.25 + 6);
      ctx.stroke();
    }
    ctx.fillStyle = `rgba(236,247,245,${0.75 - n * 0.45})`;
    for (let i = 0; i < 14; i++) {
      const life = (t * 1.8 + rand(i)) % 1;
      const fromBow = i % 2 === 0;
      const px = (fromBow ? len / 2 : -len / 2) - life * 22 * fast;
      const py = 6 - Math.sin(life * Math.PI) * (5 + rand(i + 4) * 9) * fast;
      ctx.beginPath();
      ctx.arc(px, py, 1.7 * (1 - life), 0, 7);
      ctx.fill();
    }
    const shade = (col: string) => mix(col, "#070a14", n * 0.65);
    const hull = (color: string, depth: number) => {
      ctx.fillStyle = shade(color);
      ctx.beginPath();
      ctx.moveTo(-len / 2, -depth);
      ctx.lineTo(len / 2 + 8, -depth - 3);
      ctx.quadraticCurveTo(len / 2 - 4, 7, len / 2 - 20, 7);
      ctx.lineTo(-len / 2 + 6, 7);
      ctx.closePath();
      ctx.fill();
    };
    const rect = (rx: number, ry: number, rw: number, rh: number, col: string) => {
      ctx.fillStyle = shade(col);
      ctx.fillRect(rx, ry, rw, rh);
    };
    if (b.kind === "ferry") {
      hull("#f1f2ee", 10);
      rect(-len / 2 + 4, 0, len - 14, 3, "#1f66c2");
      rect(-38, -27, 70, 17, "#e7e9e6");
      for (let i = 0; i < 6; i++) rect(-33 + i * 11, -23, 7, 7, "#35566b");
      rect(-40, -30, 74, 4, "#c4473a");
    } else if (b.kind === "ship") {
      hull("#3b4452", 15);
      rect(-len / 2 + 4, 0, len - 12, 4, "#a2463a");
      const cargo = ["#c96b3b", "#2f7a78", "#d9b04c", "#8b3a46", "#4a6fa5"];
      cargo.forEach((col, i) => rect(-44 + i * 22, -29, 20, 13, col));
      rect(-len / 2 + 6, -42, 28, 27, "#dfe2e0");
      rect(-len / 2 + 14, -54, 8, 13, "#b4352a");
    } else if (b.kind === "speed") {
      hull("#f5f5f2", 7);
      rect(-len / 2 + 2, -2, len - 8, 3, "#e2571e");
      rect(-8, -15, 22, 8, "#2c3f50");
    } else {
      ctx.fillStyle = shade("#6e4a2f");
      ctx.beginPath();
      ctx.moveTo(-len / 2 - 6, -8);
      ctx.quadraticCurveTo(0, 14, len / 2 + 8, -9);
      ctx.quadraticCurveTo(0, 0, -len / 2 - 6, -8);
      ctx.fill();
      rect(-9, -21, 10, 18, "#2f6f73");
      ctx.fillStyle = shade("#6b4330");
      ctx.beginPath();
      ctx.arc(-4, -26, 5, 0, 7);
      ctx.fill();
      const stroke = Math.sin(t * 2.4) * 10;
      ctx.strokeStyle = shade("#c8a070");
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(10 + stroke, 10);
      ctx.stroke();
    }
    ctx.restore();
  }
}
