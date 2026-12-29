// A goldfish seen from above: a bending spine, a shaded body and soft trailing fins.

type P = { x: number; y: number };

export interface FishPose {
  x: number;
  y: number;
  heading: number; // radians
  length: number;
  swim: number; // tail-beat phase
  turn: number; // -1..1, how hard it is turning
  alpha: number;
}

const N = 16;
// half-width of the body at each point of the spine, as a share of length (nose to tail root)
const WIDTH = [0.035, 0.085, 0.112, 0.13, 0.148, 0.16, 0.162, 0.154, 0.138, 0.115, 0.09, 0.066, 0.047, 0.034, 0.028, 0.024];

export const drawGoldfish = (ctx: CanvasRenderingContext2D, f: FishPose) => {
  const L = f.length;
  const spine: P[] = [];
  const normal: P[] = [];
  // local space: nose at +x, tail toward -x
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const wave = Math.sin(f.swim - t * 3.4) * L * 0.085 * t ** 1.7;
    spine.push({ x: L * (0.42 - t * 0.74), y: wave + f.turn * L * 0.16 * t * t });
  }
  for (let i = 0; i < N; i++) {
    const a = spine[Math.max(0, i - 1)];
    const b = spine[Math.min(N - 1, i + 1)];
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    normal.push({ x: -(b.y - a.y) / len, y: (b.x - a.x) / len });
  }
  const side = (s: number) => spine.map((p, i) => ({ x: p.x + normal[i].x * WIDTH[i] * L * s, y: p.y + normal[i].y * WIDTH[i] * L * s }));
  const left = side(1);
  const right = side(-1);

  const bodyPath = () => {
    ctx.beginPath();
    ctx.moveTo(spine[0].x + L * 0.045, spine[0].y);
    left.forEach((p) => ctx.lineTo(p.x, p.y));
    [...right].reverse().forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.quadraticCurveTo(spine[0].x + L * 0.05, spine[0].y - L * 0.02, spine[0].x + L * 0.045, spine[0].y);
    ctx.closePath();
  };

  // one lobe of the veil tail, lagging behind the body wave
  const root = spine[N - 1];
  const tailLobe = (s: number) => {
    const lag = Math.sin(f.swim - 4.4) * L * 0.11;
    const lag2 = Math.sin(f.swim - 5.4) * L * 0.15;
    const bend = f.turn * L * 0.12;
    const tip = { x: root.x - L * 0.5, y: root.y + s * L * 0.24 + lag2 + bend };
    ctx.beginPath();
    ctx.moveTo(root.x + L * 0.04, root.y);
    ctx.bezierCurveTo(root.x - L * 0.08, root.y + s * L * 0.09, root.x - L * 0.22, root.y + s * L * 0.3 + lag, tip.x, tip.y);
    ctx.bezierCurveTo(root.x - L * 0.36, root.y + s * L * 0.1 + lag2, root.x - L * 0.3, root.y + lag, root.x - L * 0.24, root.y + lag * 0.8);
    ctx.quadraticCurveTo(root.x - L * 0.1, root.y + lag * 0.25, root.x + L * 0.04, root.y);
    ctx.closePath();
    const g = ctx.createLinearGradient(root.x, root.y, tip.x, tip.y);
    g.addColorStop(0, "rgba(236,98,20,0.95)");
    g.addColorStop(0.55, "rgba(246,142,42,0.62)");
    g.addColorStop(1, "rgba(255,196,130,0.16)");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "rgba(196,74,10,0.3)";
    ctx.lineWidth = Math.max(0.4, L * 0.005);
    for (let k = 1; k <= 5; k++) {
      const u = k / 6;
      ctx.beginPath();
      ctx.moveTo(root.x, root.y);
      ctx.quadraticCurveTo(root.x - L * 0.18, root.y + s * L * 0.18 * u + lag * u, root.x - L * (0.3 + 0.17 * u), root.y + s * L * 0.22 * u + (lag * (1 - u) + lag2 * u) + bend * u);
      ctx.stroke();
    }
  };

  // small paddling fins
  const fin = (i: number, s: number, size: number, phase: number) => {
    const p = spine[i];
    const base = { x: p.x, y: p.y + normal[i].y * WIDTH[i] * L * s * 0.8 };
    const flap = 0.75 + Math.sin(f.swim * 1.3 + phase) * 0.28;
    ctx.save();
    ctx.translate(base.x, base.y);
    ctx.rotate(s * flap);
    ctx.beginPath();
    ctx.moveTo(L * 0.03, 0);
    ctx.quadraticCurveTo(-L * size * 0.35, s * L * size * 0.6, -L * size, s * L * size * 0.32);
    ctx.quadraticCurveTo(-L * size * 0.6, s * L * size * 0.04, -L * 0.02, 0);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, 0, -L * size, s * L * size * 0.4);
    g.addColorStop(0, "rgba(240,120,30,0.85)");
    g.addColorStop(1, "rgba(255,200,140,0.22)");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();
  };

  ctx.save();
  ctx.translate(f.x, f.y);
  ctx.rotate(f.heading);
  ctx.globalAlpha = f.alpha;

  // soft shadow on the bed below gives it depth
  ctx.save();
  ctx.translate(L * 0.1, L * 0.2);
  ctx.shadowColor = `rgba(30,60,90,${0.3 * f.alpha})`;
  ctx.shadowBlur = L * 0.14;
  ctx.shadowOffsetX = 4000;
  ctx.translate(-4000 * Math.cos(f.heading), 4000 * Math.sin(f.heading));
  ctx.fillStyle = "#000";
  bodyPath();
  ctx.fill();
  ctx.restore();

  fin(5, 1, 0.24, 0);
  fin(5, -1, 0.24, Math.PI);
  fin(10, 1, 0.13, 1);
  fin(10, -1, 0.13, 4);
  tailLobe(1);
  tailLobe(-1);

  bodyPath();
  const body = ctx.createLinearGradient(0, -L * 0.17, 0, L * 0.17);
  body.addColorStop(0, "#b9480a");
  body.addColorStop(0.22, "#f0761a");
  body.addColorStop(0.46, "#ffb03a");
  body.addColorStop(0.64, "#fb8a1e");
  body.addColorStop(1, "#a93d08");
  ctx.fillStyle = body;
  ctx.fill();

  ctx.save();
  bodyPath();
  ctx.clip();
  // pale patch and scales
  const patch = ctx.createRadialGradient(-L * 0.04, L * 0.07, 0, -L * 0.04, L * 0.07, L * 0.2);
  patch.addColorStop(0, "rgba(255,238,212,0.75)");
  patch.addColorStop(1, "rgba(255,238,212,0)");
  ctx.fillStyle = patch;
  ctx.fillRect(-L, -L, L * 2, L * 2);
  ctx.strokeStyle = "rgba(150,52,0,0.22)";
  ctx.lineWidth = Math.max(0.35, L * 0.004);
  for (let i = 4; i < 13; i++) {
    for (let k = -2; k <= 2; k++) {
      const p = spine[i];
      ctx.beginPath();
      ctx.arc(p.x + (k % 2 ? L * 0.02 : 0), p.y + k * WIDTH[i] * L * 0.38, L * 0.028, Math.PI * 0.6, Math.PI * 1.4);
      ctx.stroke();
    }
  }
  // wet highlight along the back
  ctx.strokeStyle = "rgba(255,246,225,0.55)";
  ctx.lineWidth = L * 0.026;
  ctx.lineCap = "round";
  ctx.beginPath();
  spine.slice(2, 11).forEach((p, i) => (i ? ctx.lineTo(p.x, p.y - L * 0.045) : ctx.moveTo(p.x, p.y - L * 0.045)));
  ctx.stroke();
  ctx.restore();

  // dorsal fin seen edge-on
  ctx.strokeStyle = "rgba(178,62,6,0.8)";
  ctx.lineWidth = L * 0.022;
  ctx.lineCap = "round";
  ctx.beginPath();
  spine.slice(5, 11).forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.stroke();

  // eyes bulge at the sides of the head
  for (const s of [1, -1]) {
    const ex = spine[2].x + L * 0.012;
    const ey = spine[2].y + s * L * 0.1;
    ctx.beginPath();
    ctx.arc(ex, ey, L * 0.04, 0, Math.PI * 2);
    ctx.fillStyle = "#f8a03a";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ex + L * 0.006, ey + s * L * 0.008, L * 0.027, 0, Math.PI * 2);
    ctx.fillStyle = "#1b1009";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ex + L * 0.015, ey - L * 0.006, L * 0.009, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fill();
  }
  ctx.restore();
};
