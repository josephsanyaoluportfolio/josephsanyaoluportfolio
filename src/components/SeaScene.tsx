import { useEffect, useRef } from "react";

declare global {
  interface Window {
    __fishSide?: "left" | "right";
  }
}

const NAME = "Joseph";
const SHORE = 56; // how far the wash reaches up over the page, px

type Drop = { x: number; y: number; vx: number; vy: number; life: number };
type Ring = { x: number; y: number; age: number; max: number };

/**
 * The footer seen from a drone: surf washing onto the page, pale water, the name resting just
 * under the surface, and a paddler in a canoe crossing and stirring the letters as he goes.
 */
const SeaScene = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, nameY = 0, fontSize = 100;
    let letters: { img: HTMLCanvasElement; x: number; w: number; h: number; stir: number; side: number }[] = [];

    // each letter is drawn once, then bent by the water every frame
    const buildLetters = () => {
      const probe = document.createElement("canvas").getContext("2d")!;
      const font = (px: number) => `700 ${px}px 'Playfair Display', Georgia, serif`;
      probe.font = font(100);
      const room = W - Math.max(20, W * 0.05);
      fontSize = (100 * room) / probe.measureText(NAME).width;
      probe.font = font(fontSize);
      const total = probe.measureText(NAME).width;
      let prefix = "";
      letters = [...NAME].map((ch) => {
        const x = (W - total) / 2 + probe.measureText(prefix).width;
        const w = probe.measureText(ch).width;
        prefix += ch;
        const img = document.createElement("canvas");
        const h = fontSize * 1.3;
        img.width = Math.ceil((w + fontSize * 0.2) * dpr);
        img.height = Math.ceil(h * dpr);
        const c = img.getContext("2d")!;
        c.scale(dpr, dpr);
        c.font = font(fontSize);
        c.textBaseline = "alphabetic";
        const g = c.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "#3d6f96");
        g.addColorStop(1, "#6f9fc2");
        c.fillStyle = g;
        c.fillText(ch, fontSize * 0.1, fontSize * 0.98);
        return { img, x: x - fontSize * 0.1, w: w + fontSize * 0.2, h, stir: 0, side: 1 };
      });
    };

    const size = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width;
      H = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, W > 1800 ? 1.25 : 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      buildLetters();
      nameY = H - fontSize * 1.28;
    };

    // ---- the canoe ----
    const boat = { x: 0, dir: 1, started: false, wait: 0 };
    const drops: Drop[] = [];
    const rings: Ring[] = [];
    const wake: { x: number; y: number; age: number }[] = [];
    let strokeWas = 0, wakeAt = 0;
    const boatLength = () => Math.max(120, Math.min(460, W * 0.22));
    const boatY = (x: number) => nameY + fontSize * 0.66 + Math.sin((x / W) * Math.PI * 2.2) * fontSize * 0.09;

    const drawWater = (t: number) => {
      // shoreline: two swells at different paces, so it runs up and drains back
      const surge = Math.sin(t * 0.85) * 0.65 + Math.sin(t * 0.47 + 1.3) * 0.35;
      const edge = (x: number, lag = 0) =>
        SHORE * 0.62 - surge * 22 - lag + Math.sin(x * 0.012 + t * 0.9) * 7 + Math.sin(x * 0.031 - t * 1.4) * 3.5;
      const trace = (lag: number) => {
        ctx.beginPath();
        for (let x = -10; x <= W + 10; x += 12) x < 0 ? ctx.moveTo(x, edge(x, lag)) : ctx.lineTo(x, edge(x, lag));
      };

      // damp sand left behind by the last wave
      trace(24);
      ctx.lineTo(W + 10, SHORE + 40);
      ctx.lineTo(-10, SHORE + 40);
      ctx.closePath();
      const damp = ctx.createLinearGradient(0, 0, 0, SHORE + 30);
      damp.addColorStop(0, "rgba(214,204,188,0)");
      damp.addColorStop(1, "rgba(206,196,180,0.34)");
      ctx.fillStyle = damp;
      ctx.fill();

      // the sea itself: white with a touch of sky
      trace(0);
      ctx.lineTo(W + 10, H);
      ctx.lineTo(-10, H);
      ctx.closePath();
      const sea = ctx.createLinearGradient(0, 0, 0, H);
      sea.addColorStop(0, "#f4f9fc");
      sea.addColorStop(0.4, "#e9f3fa");
      sea.addColorStop(1, "#d6e9f6");
      ctx.fillStyle = sea;
      ctx.fill();

      // sky reflected in slow swells, and glints
      ctx.save();
      ctx.clip();
      const rows = Math.ceil(H / 34);
      for (let r = 2; r < rows; r++) {
        const y = r * 34;
        ctx.beginPath();
        for (let x = 0; x <= W + 16; x += 16) {
          const yy = y + Math.sin(x * 0.014 + t * 0.7 + r * 1.7) * 7 + Math.sin(x * 0.005 - t * 0.4 + r) * 11;
          x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy);
        }
        ctx.strokeStyle = r % 2 ? "rgba(255,255,255,0.85)" : "rgba(128,178,214,0.17)";
        ctx.lineWidth = r % 2 ? 2.6 : 1.6;
        ctx.stroke();
      }
      for (let i = 0; i < W / 26; i++) {
        const x = (i * 137.5 + Math.sin(t * 0.3 + i) * 30) % W;
        const y = SHORE + ((i * 83.7) % (H - SHORE));
        const spark = Math.max(0, Math.sin(t * 1.8 + i * 2.3)) ** 6;
        ctx.fillStyle = `rgba(255,255,255,${spark})`;
        ctx.fillRect(x, y, 6, 1.6);
      }
      ctx.restore();

      // surf: a bright foam lip, a thinner second line and loose bubbles
      for (const [lag, width, alpha] of [[0, 7, 0.95], [-12, 2.5, 0.75], [-26, 1.4, 0.45]] as const) {
        trace(lag);
        ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
        ctx.lineWidth = width;
        ctx.lineJoin = "round";
        ctx.shadowColor = "rgba(70,130,175,0.35)";
        ctx.shadowBlur = 5;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
      ctx.fillStyle = "rgba(255,255,255,0.95)";
      for (let i = 0; i < W / 9; i++) {
        const x = (i * 61.8) % W;
        const y = edge(x) + ((i * 29) % 17) - 3 + Math.sin(t * 2 + i) * 1.5;
        ctx.beginPath();
        ctx.arc(x, y, 0.6 + (i % 4) * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      trace(2.5);
      ctx.strokeStyle = "rgba(96,155,196,0.28)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    };

    const scratch = document.createElement("canvas");
    const sc = scratch.getContext("2d")!;
    const drawName = (t: number) => {
      const slice = Math.max(3, Math.round(fontSize / 70));
      letters.forEach((l, i) => {
        const bob = Math.sin(t * 1.1 + i * 0.9) * fontSize * 0.012 + Math.sin(t * 7 + i) * l.stir * fontSize * 0.03;
        const amp = fontSize * (0.006 + l.stir * 0.05);
        ctx.save();
        ctx.translate(l.x + l.w / 2, nameY + l.h / 2 + bob);
        ctx.rotate(Math.sin(t * 5 + i * 2) * l.stir * 0.11 * l.side);
        ctx.translate(-l.w / 2, -l.h / 2);
        const pad = Math.ceil(fontSize * 0.12);
        scratch.width = l.img.width + pad * 2 * dpr;
        scratch.height = l.img.height;
        const rows = Math.max(1, Math.round(slice * dpr));
        for (let y = 0; y < l.img.height; y += rows) {
          const v = y / dpr;
          const shift = Math.sin(v * (14 / fontSize) + t * 2.1 + i) * amp + Math.sin(v * (37 / fontSize) - t * 3.2) * amp * 0.45;
          sc.drawImage(l.img, 0, y, l.img.width, rows, Math.round((pad + shift) * dpr), y, l.img.width, rows);
        }
        ctx.globalAlpha = 0.38 - l.stir * 0.1;
        ctx.drawImage(scratch, -pad, 0, scratch.width / dpr, scratch.height / dpr);
        ctx.restore();
      });
    };

    const drawCanoe = (t: number, dt: number) => {
      const L = boatLength();
      const B = L * 0.2;
      const speed = Math.max(46, W * 0.062);
      if (!boat.started) {
        boat.dir = window.__fishSide === "right" ? -1 : 1;
        // begin just inside the edge so he is seen straight away
        boat.x = boat.dir === 1 ? -L * 0.15 : W + L * 0.15;
        boat.started = true;
      }
      const stroke = t * 2.3; // one stroke per cycle
      const cycle = (stroke / (Math.PI * 2)) % 1;
      const side = Math.floor(stroke / (Math.PI * 2) / 3) % 2 ? -1 : 1; // swaps sides every third stroke
      const pull = cycle < 0.6;
      boat.x += boat.dir * speed * (pull ? 1.2 : 0.7) * dt;
      if (boat.dir === 1 ? boat.x > W + L : boat.x < -L) boat.dir *= -1;
      const y = boatY(boat.x);
      const slope = (boatY(boat.x + 4) - boatY(boat.x - 4)) / 8;
      const angle = Math.atan(slope) * boat.dir + Math.sin(stroke) * 0.025 * side;

      // stir the letters he reaches, in the order he meets them
      for (const l of letters) {
        if (Math.abs(boat.x - (l.x + l.w / 2)) < l.w / 2 + L * 0.12) {
          l.stir = Math.min(1, l.stir + dt * 3);
          l.side = side;
        }
      }

      // wake: a spreading V of foam behind the stern
      wakeAt += dt;
      if (wakeAt > 0.07) {
        wakeAt = 0;
        wake.push({ x: boat.x - boat.dir * L * 0.46, y: boatY(boat.x - boat.dir * L * 0.46), age: 0 });
      }
      for (let i = wake.length - 1; i >= 0; i--) {
        wake[i].age += dt;
        if (wake[i].age > 3.2) wake.splice(i, 1);
      }
      ctx.lineCap = "round";
      for (const side2 of [1, -1]) {
        for (let i = 1; i < wake.length; i++) {
          const [p, q] = [wake[i - 1], wake[i]];
          if (Math.abs(p.x - q.x) > L) continue;
          const k = q.age / 3.2;
          const off = (n: typeof p) => n.y + side2 * (B * 0.3 + n.age * L * 0.12) + Math.sin(n.x * 0.09) * 2;
          ctx.beginPath();
          ctx.moveTo(p.x, off(p));
          ctx.lineTo(q.x, off(q));
          ctx.strokeStyle = `rgba(120,170,208,${(1 - k) * 0.22})`;
          ctx.lineWidth = 2 + (1 - k) * 6;
          ctx.stroke();
          ctx.strokeStyle = `rgba(255,255,255,${(1 - k) * 0.9})`;
          ctx.lineWidth = 1 + (1 - k) * 3;
          ctx.stroke();
        }
      }

      // where the blade is, relative to the boat (x forward)
      const reach = pull ? L * 0.24 - (cycle / 0.6) * L * 0.42 : -L * 0.18 + ((cycle - 0.6) / 0.4) * L * 0.42;
      const out = side * (B * 0.5 + L * (pull ? 0.1 : 0.14));
      const world = (lx: number, ly: number) => ({
        x: boat.x + boat.dir * (lx * Math.cos(angle) - ly * Math.sin(angle)),
        y: y + lx * Math.sin(angle) + ly * Math.cos(angle),
      });

      // splash where the blade enters, rings as it pulls
      if (pull && strokeWas > 0.9) {
        const e = world(reach, out);
        rings.push({ x: e.x, y: e.y, age: 0, max: L * 0.2 });
        for (let i = 0; i < 12; i++) drops.push({ x: e.x, y: e.y, vx: (Math.random() - 0.5) * L * 0.9, vy: (Math.random() - 0.5) * L * 0.9, life: 0.35 + Math.random() * 0.35 });
      }
      if (pull && Math.random() < dt * 9) {
        const e = world(reach, out);
        rings.push({ x: e.x, y: e.y, age: 0, max: L * 0.1 });
      }
      strokeWas = cycle;

      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.age += dt;
        const k = r.age / 1.4;
        if (k > 1) { rings.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3 + k * r.max, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(100,160,205,${(1 - k) * 0.42})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(r.x, r.y, 1 + k * r.max * 0.7, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,255,255,${(1 - k) * 0.9})`;
        ctx.stroke();
      }

      ctx.save();
      ctx.translate(boat.x, y);
      ctx.scale(boat.dir, 1);
      ctx.rotate(angle);

      const hull = (l: number, b: number) => {
        ctx.beginPath();
        ctx.moveTo(l / 2, 0);
        ctx.bezierCurveTo(l * 0.28, -b * 0.66, -l * 0.28, -b * 0.66, -l / 2, 0);
        ctx.bezierCurveTo(-l * 0.28, b * 0.66, l * 0.28, b * 0.66, l / 2, 0);
        ctx.closePath();
      };

      // shadow on the water, offset by the high sun
      ctx.save();
      ctx.translate(L * 0.035, L * 0.085);
      hull(L, B);
      ctx.fillStyle = "rgba(48,92,128,0.2)";
      ctx.shadowColor = "rgba(48,92,128,0.3)";
      ctx.shadowBlur = L * 0.04;
      ctx.fill();
      ctx.restore();

      // wooden hull, gunwale, hollow and ribs
      hull(L, B);
      const wood = ctx.createLinearGradient(0, -B / 2, 0, B / 2);
      wood.addColorStop(0, "#c99660");
      wood.addColorStop(0.5, "#a9713f");
      wood.addColorStop(1, "#7a4a26");
      ctx.fillStyle = wood;
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.7)";
      ctx.lineWidth = 1;
      ctx.stroke();
      hull(L * 0.9, B * 0.7);
      const inside = ctx.createLinearGradient(0, -B / 2, 0, B / 2);
      inside.addColorStop(0, "#5a351c");
      inside.addColorStop(0.55, "#8a5a32");
      inside.addColorStop(1, "#a06c3e");
      ctx.fillStyle = inside;
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = "rgba(40,22,10,0.4)";
      ctx.lineWidth = Math.max(1, L * 0.008);
      for (let x = -L * 0.4; x <= L * 0.4; x += L * 0.1) {
        ctx.beginPath();
        ctx.moveTo(x, -B);
        ctx.lineTo(x, B);
        ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = "#b98752";
      ctx.fillRect(L * 0.2, -B * 0.33, L * 0.035, B * 0.66);
      ctx.fillRect(-L * 0.27, -B * 0.33, L * 0.035, B * 0.66);

      // the paddler, seen from straight above; torso twists with each stroke
      const lean = pull ? (cycle / 0.6) * 2 - 1 : 1 - ((cycle - 0.6) / 0.4) * 2;
      const twist = -lean * 0.28 * side;
      const px = -L * 0.02 - lean * L * 0.015;
      // legs
      ctx.strokeStyle = "#2c3947";
      ctx.lineCap = "round";
      ctx.lineWidth = B * 0.2;
      for (const s of [1, -1]) {
        ctx.beginPath();
        ctx.moveTo(px - L * 0.03, s * B * 0.1);
        ctx.lineTo(px + L * 0.13, s * B * 0.2);
        ctx.stroke();
      }
      // paddle geometry: top hand over the shoulder, blade out to one side
      const grip = { x: px + L * 0.06 + reach * 0.2, y: -side * B * 0.04 };
      const blade = { x: reach, y: out };
      const hand = { x: grip.x + (blade.x - grip.x) * 0.5, y: grip.y + (blade.y - grip.y) * 0.5 };
      const shoulder = (s: number) => ({ x: px - Math.sin(twist) * s * B * 0.4, y: Math.cos(twist) * s * B * 0.4 });
      ctx.lineWidth = B * 0.16;
      for (const [from, to] of [[shoulder(side), hand], [shoulder(-side), grip]]) {
        ctx.strokeStyle = "#e8703a";
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        const mid = { x: (from.x + to.x) / 2 - L * 0.015, y: (from.y + to.y) / 2 + Math.sign(from.y || 1) * B * 0.14 };
        ctx.lineTo(mid.x, mid.y);
        ctx.stroke();
        ctx.strokeStyle = "#7a4b32";
        ctx.lineWidth = B * 0.11;
        ctx.beginPath();
        ctx.moveTo(mid.x, mid.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
        ctx.lineWidth = B * 0.16;
      }
      // shoulders and life vest
      ctx.save();
      ctx.translate(px, 0);
      ctx.rotate(twist);
      ctx.beginPath();
      ctx.ellipse(0, 0, B * 0.27, B * 0.5, 0, 0, Math.PI * 2);
      const vest = ctx.createLinearGradient(-B * 0.3, -B * 0.5, B * 0.3, B * 0.5);
      vest.addColorStop(0, "#ff9a55");
      vest.addColorStop(1, "#cf5418");
      ctx.fillStyle = vest;
      ctx.fill();
      ctx.restore();
      // shaft and blade
      ctx.strokeStyle = "#5d3a1d";
      ctx.lineWidth = Math.max(2, L * 0.016);
      ctx.beginPath();
      ctx.moveTo(grip.x, grip.y);
      ctx.lineTo(blade.x, blade.y);
      ctx.stroke();
      ctx.save();
      ctx.translate(blade.x, blade.y);
      ctx.rotate(Math.atan2(blade.y - grip.y, blade.x - grip.x));
      ctx.beginPath();
      ctx.ellipse(L * 0.035, 0, L * 0.065, L * 0.028, 0, 0, Math.PI * 2);
      ctx.fillStyle = pull ? "rgba(146,104,66,0.6)" : "#9c6b3c"; // dipped blade looks submerged
      ctx.fill();
      ctx.restore();
      // head with a straw hat
      ctx.beginPath();
      ctx.arc(px + L * 0.012, 0, B * 0.24, 0, Math.PI * 2);
      const hat = ctx.createRadialGradient(px - B * 0.06, -B * 0.08, 1, px, 0, B * 0.27);
      hat.addColorStop(0, "#f7e6b8");
      hat.addColorStop(1, "#c6a265");
      ctx.fillStyle = hat;
      ctx.shadowColor = "rgba(40,20,5,0.45)";
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(px + L * 0.012, 0, B * 0.12, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(120,88,40,0.55)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // bow wave
      ctx.strokeStyle = "rgba(255,255,255,0.95)";
      ctx.lineWidth = 2.4;
      for (const s of [1, -1]) {
        const a = world(L * 0.5, 0), b = world(L * 0.3, s * B * 0.75), c = world(L * 0.08, s * B * 1.05);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(b.x, b.y, c.x, c.y);
        ctx.stroke();
      }

      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.life -= dt;
        if (d.life <= 0) { drops.splice(i, 1); continue; }
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vx *= 0.93;
        d.vy *= 0.93;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1 + d.life * 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${Math.min(1, d.life * 2.4)})`;
        ctx.shadowColor = "rgba(60,120,170,0.5)";
        ctx.shadowBlur = 3;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };

    let frame = 0, prev = performance.now(), visible = false, clock = 0;
    const paint = (dt: number) => {
      clock += dt;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      drawWater(clock);
      drawName(clock);
      letters.forEach((l) => (l.stir *= Math.exp(-dt * 1.1))); // settle back together
      if (!still) drawCanoe(clock, dt);
    };
    const step = (now: number) => {
      frame = requestAnimationFrame(step);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      if (!visible || document.hidden) return;
      paint(dt);
    };

    size();
    paint(0);
    void document.fonts?.load("700 100px 'Playfair Display'").then(() => { size(); paint(0); }).catch(() => undefined);
    const resize = new ResizeObserver(() => { size(); paint(0); });
    resize.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      // a fresh visit starts the canoe from the side the goldfish is on
      if (!entry.isIntersecting) boat.started = false;
      visible = entry.isIntersecting;
    });
    seen.observe(canvas);
    if (!still) frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
    };
  }, []);

  return <canvas ref={ref} id="sea" role="img" aria-label="Joseph" className="pointer-events-none absolute inset-x-0 bottom-0 -top-14 h-[calc(100%+3.5rem)] w-full" />;
};

export default SeaScene;
