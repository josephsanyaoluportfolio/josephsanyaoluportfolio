import * as THREE from "three";
import { createCanoe } from "./canoe";
import { measureReach } from "./reach";
import { fragmentShader, vertexShader } from "./water";

const NAME = "Joseph";
const TILT = -0.62; // how far the canoe is tipped toward the viewer, as a drone would see it

/** Runs the footer sea on the given canvas until the returned function is called. */
export const startSea = (canvas: HTMLCanvasElement, giveUp: () => void) => {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, premultipliedAlpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.autoClear = false;
  renderer.debug.onShaderError = () => window.setTimeout(giveUp);

  let W = 1, H = 1, dpr = 1, above = 80, fontSize = 100, nameTop = 0;

  // ---- water ----
  const nameCanvas = document.createElement("canvas");
  const nameTexture = new THREE.CanvasTexture(nameCanvas);
  nameTexture.generateMipmaps = false;
  nameTexture.minFilter = THREE.LinearFilter;
  const letters = Array.from({ length: NAME.length }, () => new THREE.Vector4());
  const rings = Array.from({ length: 10 }, () => new THREE.Vector4(0, 0, 0, 0));
  const uniforms = {
    uTime: { value: 0 },
    uSize: { value: new THREE.Vector2(1, 1) },
    uDpr: { value: 1 },
    uAbove: { value: 80 },
    uName: { value: nameTexture },
    uLetters: { value: letters },
    uRings: { value: rings },
    uBoat: { value: new THREE.Vector4(-999, -999, 1, 100) },
    uScale: { value: 1 },
    uNameScale: { value: 1 },
  };
  const water = new THREE.Scene();
  water.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, blending: THREE.NoBlending, depthWrite: false })));
  const flat = new THREE.Camera();

  // ---- boat, lit by a high morning sun and the sky ----
  const world = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(0, 1, 1, 0, -2000, 2000);
  camera.position.z = 1000;
  world.add(new THREE.HemisphereLight(0xdcecff, 0x8a7458, 1.5));
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.6);
  sun.position.set(-0.5, 0.65, 0.75);
  world.add(sun);

  const canoe = createCanoe();
  const tilt = new THREE.Group();
  tilt.rotation.x = TILT;
  tilt.add(canoe.root);
  world.add(tilt);

  // soft shadow lying on the water
  const blur = document.createElement("canvas");
  blur.width = 256;
  blur.height = 64;
  const bg = blur.getContext("2d")!;
  bg.filter = "blur(7px)";
  bg.fillStyle = "rgba(20,55,85,0.55)";
  bg.beginPath();
  bg.ellipse(128, 32, 108, 15, 0, 0, Math.PI * 2);
  bg.fill();
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.3), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(blur), transparent: true, depthWrite: false }));
  shadow.renderOrder = -1;
  world.add(shadow);

  // spray thrown up by the blade
  const DROPS = 90;
  const dropPos = new Float32Array(DROPS * 3).fill(-9999);
  const drops = Array.from({ length: DROPS }, () => ({ x: 0, y: 0, vx: 0, vy: 0, life: 0 }));
  const dot = document.createElement("canvas");
  dot.width = dot.height = 32;
  const dg = dot.getContext("2d")!;
  const glow = dg.createRadialGradient(16, 16, 2, 16, 16, 15);
  glow.addColorStop(0, "rgba(255,255,255,1)");
  glow.addColorStop(0.55, "rgba(240,249,255,0.9)");
  glow.addColorStop(0.75, "rgba(120,165,200,0.45)");
  glow.addColorStop(1, "rgba(120,165,200,0)");
  dg.fillStyle = glow;
  dg.fillRect(0, 0, 32, 32);
  const dropGeo = new THREE.BufferGeometry();
  dropGeo.setAttribute("position", new THREE.BufferAttribute(dropPos, 3));
  const dropMat = new THREE.PointsMaterial({ map: new THREE.CanvasTexture(dot), size: 6, transparent: true, depthTest: false, sizeAttenuation: false });
  const spray = new THREE.Points(dropGeo, dropMat);
  spray.frustumCulled = false;
  world.add(spray);
  let nextDrop = 0, nextRing = 0;

  const splash = (x: number, y: number, strength: number, count: number, force: number) => {
    rings[nextRing++ % rings.length].set(x, y, 0, strength);
    for (let i = 0; i < count; i++) {
      const d = drops[nextDrop++ % DROPS];
      const a = Math.random() * Math.PI * 2, s = Math.random() * force;
      Object.assign(d, { x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.3 + Math.random() * 0.45 });
    }
  };

  // ---- layout ----
  const drawName = () => {
    nameCanvas.width = Math.ceil(W);
    nameCanvas.height = Math.ceil(H);
    const c = nameCanvas.getContext("2d")!;
    const font = (px: number) => `700 ${px}px 'Playfair Display', Georgia, serif`;
    c.font = font(100);
    fontSize = (100 * (W - Math.max(20, W * 0.05))) / c.measureText(NAME).width;
    c.font = font(fontSize);
    const total = c.measureText(NAME).width;
    const baseline = H - fontSize * 0.3;
    nameTop = baseline - fontSize * 0.75;
    let x = (W - total) / 2;
    c.fillStyle = "#000";
    [...NAME].forEach((ch, i) => {
      const prefix = c.measureText(NAME.slice(0, i)).width;
      const w = c.measureText(ch).width;
      letters[i].set(x + prefix, x + prefix + w, letters[i].z, 0);
    });
    c.fillText(NAME, x, baseline);
    nameTexture.dispose(); // size may have changed
    nameTexture.needsUpdate = true;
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
    // never ask a graphics chip for more than about 1.3 million pixels of water
    dpr = Math.min(window.devicePixelRatio || 1, 1.6, Math.max(0.75, Math.sqrt(1.3e6 / (W * H))));
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    camera.left = 0;
    camera.right = W;
    camera.top = H;
    camera.bottom = 0;
    camera.updateProjectionMatrix();
    uniforms.uSize.value.set(W, H);
    uniforms.uDpr.value = dpr;
    uniforms.uAbove.value = above;
    drawName();
    const open = canvas.parentElement!.querySelector("[data-open-water]");
    if (open) room = (lane() - fontSize * 0.04 - (open.getBoundingClientRect().top - canvas.getBoundingClientRect().top)) / 0.3;
  };

  // ---- the journey ----
  const boat = { x: 0, dir: 1, started: false };
  let clock = 0, lastCycle = 0;
  // On a phone the canoe is large beside the name, so it really troubles the letters. Tablets and
  // desktops show that same picture enlarged: canoe, pace, wake and the shaking of the name.
  const PHONE_BOAT = 150, PHONE_NAME = 118;
  let room = 1e4; // longest canoe that stays below the footer's words
  const boatLength = () => Math.max(PHONE_BOAT, Math.min(W < 640 ? W * 0.24 : Math.min(560, W * 0.3, room), 560));
  const boatScale = () => (W < 640 ? 1 : boatLength() / PHONE_BOAT);
  const nameScale = () => (W < 640 ? 1 : Math.max(1, fontSize / PHONE_NAME));
  // wider screens paddle lower across the letters, clear of the words above
  const lane = () => nameTop + fontSize * (W < 640 ? 0.34 : 0.55);
  const boatY = (x: number) => lane() + Math.sin((x / W) * Math.PI * 2.2) * fontSize * (W < 640 ? 0.09 : 0.04);

  const frame = (dt: number) => {
    clock += dt;
    const L = boatLength();
    if (!boat.started) {
      boat.dir = window.__fishSide === "right" ? -1 : 1;
      boat.x = boat.dir === 1 ? -L * 0.1 : W + L * 0.1; // just at the edge, so he is seen straight away
      boat.started = true;
    }
    const stroke = clock * 2.1;
    const cycle = (stroke / (Math.PI * 2)) % 1;
    const side = Math.floor(stroke / (Math.PI * 2) / 3) % 2 ? -1 : 1; // changes side every third stroke
    boat.x += boat.dir * 48 * boatScale() * (cycle < 0.6 ? 1.25 : 0.65) * dt;
    if (boat.dir === 1 ? boat.x > W + L * 0.8 : boat.x < -L * 0.8) boat.dir *= -1;
    const y = boatY(boat.x);
    const heading = Math.atan((boatY(boat.x + 4) - boatY(boat.x - 4)) / 8) * boat.dir;

    const { tip, pull } = canoe.pose(cycle, side);
    // y is measured downwards on screen and upwards in the 3D scene
    tilt.position.set(boat.x, H - y, 40);
    tilt.scale.setScalar(L);
    canoe.root.rotation.set(Math.sin(clock * 1.7) * 0.025 + Math.sin(stroke) * 0.03 * side, Math.sin(clock * 2.3) * 0.012, boat.dir === 1 ? -heading : Math.PI + heading);
    shadow.position.set(boat.x + L * 0.035, H - y - L * 0.085, 1);
    shadow.scale.setScalar(L);
    shadow.rotation.z = -heading * boat.dir;
    uniforms.uBoat.value.set(boat.x, y, boat.dir, L);
    uniforms.uScale.value = boatScale();
    uniforms.uNameScale.value = nameScale();

    // blade position back on screen
    tilt.updateMatrixWorld(true);
    const p = tip.applyMatrix4(canoe.root.matrixWorld);
    const bladeX = p.x, bladeY = H - p.y;
    if (cycle < lastCycle) splash(bladeX, bladeY, 1, 16, L * 0.55); // entering the water
    if (pull && lastCycle < 0.56 && cycle >= 0.56) splash(bladeX, bladeY, 0.7, 10, L * 0.4); // leaving it
    lastCycle = cycle;

    for (const r of rings) {
      if (r.w > 0) r.z += dt;
      if (r.z > 2.6) r.w = 0;
    }
    drops.forEach((d, i) => {
      if (d.life > 0) {
        d.life -= dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vx *= 0.92;
        d.vy *= 0.92;
      }
      dropPos.set(d.life > 0 ? [d.x, H - d.y, 600] : [-9999, -9999, 0], i * 3);
    });
    dropGeo.attributes.position.needsUpdate = true;
    dropMat.size = Math.max(4, L * 0.028) * dpr;

    // letters shake as he reaches them, one after another, then settle
    for (const l of letters) {
      if (Math.abs(boat.x - (l.x + l.y) / 2) < (l.y - l.x) / 2 + (W < 640 ? L * 0.14 : fontSize * 0.18)) l.z = Math.min(1, l.z + dt * 3.2);
      l.z *= Math.exp(-dt * 1.15);
    }

    uniforms.uTime.value = clock;
    renderer.clear();
    renderer.render(water, flat);
    renderer.clearDepth();
    renderer.render(world, camera);
    canvas.dataset.canoe = `${boat.x},${y},${L}`; // so the goldfish can keep clear of him
  };

  let raf = 0, prev = performance.now(), visible = false;
  const step = (now: number) => {
    raf = requestAnimationFrame(step);
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    if (!visible || document.hidden) return;
    frame(still ? dt * 0.6 : dt); // gentler for people who ask for less motion
  };
  const repaint = (force = false) => {
    layout(force);
    frame(0);
  };

  clock = 2.1;
  repaint(true);
  void document.fonts?.load("700 100px 'Playfair Display'").then(() => repaint(true)).catch(() => undefined);
  const resize = new ResizeObserver(() => repaint());
  resize.observe(canvas.parentElement!);
  if (canvas.parentElement!.previousElementSibling) resize.observe(canvas.parentElement!.previousElementSibling);
  const recheck = window.setInterval(() => visible && layout(), 1200);
  const seen = new IntersectionObserver(([entry]) => {
    // a fresh visit starts the canoe from the side the goldfish is on
    if (!entry.isIntersecting) boat.started = false;
    visible = entry.isIntersecting;
    if (visible) layout();
  });
  seen.observe(canvas);
  raf = requestAnimationFrame(step);

  return () => {
    cancelAnimationFrame(raf);
    window.clearInterval(recheck);
    resize.disconnect();
    seen.disconnect();
    renderer.dispose();
  };
};
