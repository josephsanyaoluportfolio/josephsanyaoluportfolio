import * as THREE from "three";

// A wooden dugout and its paddler, modelled and lit in 3D. Local axes: x forward, y across, z up.
// Everything is built one unit long and scaled to the screen.

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

const grainTexture = (base: string, dark: string, light: string) => {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const g = c.getContext("2d")!;
  g.fillStyle = base;
  g.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 420; i++) {
    g.strokeStyle = Math.random() < 0.6 ? dark : light;
    g.globalAlpha = 0.1 + Math.random() * 0.35;
    g.lineWidth = 0.5 + Math.random() * 2;
    const y = Math.random() * 128;
    const x = Math.random() * 512;
    g.beginPath();
    g.moveTo(x, y);
    g.bezierCurveTo(x + 40, y + (Math.random() - 0.5) * 9, x + 90, y + (Math.random() - 0.5) * 9, x + 60 + Math.random() * 190, y);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};

const HALF_BEAM = 0.105;
const beam = (u: number) => HALF_BEAM * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u * 2 - 1), 2.1)), 0.85);
const sheer = (u: number) => 0.05 + Math.pow(Math.abs(u * 2 - 1), 3) * 0.045; // ends rise

// a U-shaped skin lofted along the length
const shell = (inset: number, keel: number, material: THREE.Material) => {
  const NU = 56, NV = 20;
  const pos: number[] = [], uv: number[] = [], index: number[] = [];
  for (let i = 0; i <= NU; i++) {
    const u = i / NU;
    for (let j = 0; j <= NV; j++) {
      const a = (j / NV) * Math.PI;
      pos.push((u - 0.5) * (1 - inset * 0.6), Math.cos(a) * beam(u) * (1 - inset), sheer(u) - Math.pow(Math.sin(a), 0.7) * (sheer(u) + keel));
      uv.push(u, j / NV);
    }
  }
  for (let i = 0; i < NU; i++) {
    for (let j = 0; j < NV; j++) {
      const a = i * (NV + 1) + j, b = a + NV + 1;
      index.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(index);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, material);
};

const mat = (color: number, roughness = 0.75, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, ...extra });

/** A limb segment that tapers from one joint to the next; `set` moves it. */
const limb = (r1: number, r2: number, material: THREE.Material, parent: THREE.Object3D) => {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, 1, 14, 1, true), material);
  const a = new THREE.Mesh(new THREE.SphereGeometry(r1, 14, 10), material);
  const b = new THREE.Mesh(new THREE.SphereGeometry(r2, 14, 10), material);
  g.add(body, a, b);
  parent.add(g);
  const up = v(0, 1, 0), dir = v(0, 0, 0);
  return (from: THREE.Vector3, to: THREE.Vector3) => {
    dir.subVectors(to, from);
    body.scale.set(1, dir.length(), 1);
    body.position.copy(from).addScaledVector(dir, 0.5);
    body.quaternion.setFromUnitVectors(up, dir.normalize());
    a.position.copy(from);
    b.position.copy(to);
  };
};

// where the elbow goes for an arm of two equal bones reaching from shoulder to hand
const elbow = (shoulder: THREE.Vector3, hand: THREE.Vector3, bone: number, bias: THREE.Vector3) => {
  const mid = shoulder.clone().add(hand).multiplyScalar(0.5);
  const half = shoulder.distanceTo(hand) / 2;
  const bend = Math.sqrt(Math.max(0, bone * bone - half * half));
  const axis = hand.clone().sub(shoulder).normalize();
  const out = bias.clone().addScaledVector(axis, -bias.dot(axis)).normalize();
  return mid.addScaledVector(out, bend);
};

export const createCanoe = () => {
  const root = new THREE.Group();

  const outerWood = mat(0xffffff, 0.6, { map: grainTexture("#7b4a28", "#2e1709", "#b07c4c"), side: THREE.DoubleSide });
  const innerWood = mat(0xffffff, 0.8, { map: grainTexture("#9a6a41", "#4a2a13", "#c99a68"), side: THREE.DoubleSide });
  const rimWood = mat(0xffffff, 0.45, { map: grainTexture("#b8875a", "#6b4020", "#e0bb8c") });

  root.add(shell(0, 0.055, outerWood), shell(0.13, 0.032, innerWood));

  // gunwales cap the two edges
  for (const s of [1, -1]) {
    const pts = Array.from({ length: 41 }, (_, i) => {
      const u = i / 40;
      return v((u - 0.5) * 0.975, s * beam(u) * 0.94, sheer(u));
    });
    root.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.0095, 8), rimWood));
  }
  for (const x of [-0.27, 0.22, 0.34]) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(0.035, beam(x + 0.5) * 1.8, 0.012), rimWood);
    plank.position.set(x, 0, 0.038);
    root.add(plank);
  }
  // a coil of rope and a basket of the day's things
  const rope = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.008, 8, 24), mat(0xc9b183, 0.9));
  rope.position.set(0.3, 0.005, 0.02);
  const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.034, 0.045, 20), mat(0xa9824f, 0.9));
  basket.rotation.x = Math.PI / 2;
  basket.position.set(-0.34, 0, 0.01);
  root.add(rope, basket);

  // ---- the paddler ----
  const skin = mat(0x6b4331, 0.55);
  const shirt = mat(0x2f5f8a, 0.85);
  const trousers = mat(0x3b3b40, 0.9);
  const hair = mat(0x14100d, 1);

  const person = new THREE.Group();
  root.add(person);

  // legs stretched forward from the seat
  for (const s of [1, -1]) {
    const hip = v(-0.04, s * 0.03, 0.035), knee = v(0.09, s * 0.058, 0.085), ankle = v(0.185, s * 0.038, 0.02);
    limb(0.031, 0.023, trousers, person)(hip, knee);
    limb(0.022, 0.015, trousers, person)(knee, ankle);
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.018, 14, 10), skin);
    foot.scale.set(1.7, 0.9, 0.8);
    foot.position.copy(ankle).add(v(0.022, 0, 0));
    person.add(foot);
  }

  const torso = new THREE.Group();
  torso.position.set(-0.05, 0, 0.04);
  person.add(torso);
  const chest = new THREE.Mesh(
    new THREE.LatheGeometry([[0.001, 0], [0.042, 0.004], [0.043, 0.05], [0.055, 0.105], [0.058, 0.135], [0.036, 0.158], [0.001, 0.165]].map(([r, h]) => new THREE.Vector2(r, h)), 28),
    shirt,
  );
  chest.rotation.x = Math.PI / 2; // lathe axis to up
  chest.scale.set(0.78, 1, 1.22); // broad across, shallow front to back
  torso.add(chest);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.035, 14), skin);
  neck.rotation.x = Math.PI / 2;
  neck.position.set(0.004, 0, 0.172);
  torso.add(neck);

  const head = new THREE.Group();
  head.position.set(0.012, 0, 0.215);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.039, 28, 22), skin);
  skull.scale.set(1.08, 0.94, 1.08);
  head.add(skull);
  const crop = new THREE.Mesh(new THREE.SphereGeometry(0.0405, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.56), hair);
  crop.rotation.set(Math.PI / 2, 0, 0);
  crop.rotateX(-0.0);
  crop.rotateZ(0.42); // tipped back, leaving the forehead and face
  crop.scale.set(1.09, 1.09, 0.95);
  crop.position.set(-0.002, 0, 0.003);
  head.add(crop);
  for (const s of [1, -1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.01, 10, 8), skin);
    ear.scale.set(0.8, 0.5, 1.2);
    ear.position.set(-0.002, s * 0.037, 0);
    head.add(ear);
  }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.008, 10, 8), skin);
  nose.position.set(0.042, 0, -0.004);
  head.add(nose);

  const arms = [1, -1].map((s) => ({
    s,
    upper: limb(0.024, 0.018, shirt, person),
    lower: limb(0.017, 0.012, skin, person),
    hand: (() => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.015, 14, 10), skin);
      person.add(m);
      return m;
    })(),
  }));

  const paddle = new THREE.Group();
  root.add(paddle);
  const paddleWood = mat(0xffffff, 0.5, { map: grainTexture("#8c5a30", "#44240e", "#c08c58"), transparent: true });
  const shaft = limb(0.0065, 0.0065, paddleWood, paddle);
  const grip = limb(0.008, 0.008, paddleWood, paddle);
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.008);
  shape.bezierCurveTo(0.04, 0.042, 0.12, 0.038, 0.135, 0);
  shape.bezierCurveTo(0.12, -0.038, 0.04, -0.042, 0, -0.008);
  const blade = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.006, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.002, bevelSegments: 2 }), paddleWood);
  paddle.add(blade);

  /** Pose for a point in the stroke; returns where the blade is, in boat space. */
  const pose = (cycle: number, side: number) => {
    const pull = cycle < 0.6;
    const k = pull ? cycle / 0.6 : (cycle - 0.6) / 0.4;
    const reach = pull ? 0.2 - k * 0.36 : -0.16 + k * 0.36;
    const lift = pull ? 0 : Math.sin(k * Math.PI) * 0.09;
    const tip = v(reach, side * (0.2 + (pull ? 0 : 0.035)), -0.035 + lift);
    const lean = pull ? 0.3 - k * 0.42 : -0.12 + k * 0.42;

    torso.rotation.set(-side * 0.06, lean, side * (pull ? -0.32 + k * 0.6 : 0.28 - k * 0.6));
    head.rotation.z = -torso.rotation.z * 0.7; // eyes stay on the way ahead
    torso.updateMatrix();

    const top = v(0.03 + reach * 0.16, side * 0.025, 0.215 + lift * 0.4);
    const low = top.clone().lerp(tip, 0.56);
    for (const arm of arms) {
      const shoulder = v(0.002, arm.s * 0.066, 0.13).applyMatrix4(torso.matrix);
      const target = arm.s === side ? low : top;
      const joint = elbow(shoulder, target, 0.11, v(-0.35, arm.s, -0.55));
      arm.upper(shoulder, joint);
      arm.lower(joint, target);
      arm.hand.position.copy(target);
    }
    const dir = tip.clone().sub(top).normalize();
    const neckPoint = tip.clone().addScaledVector(dir, -0.05);
    shaft(top, neckPoint);
    grip(top.clone().add(v(-0.018, 0, 0)), top.clone().add(v(0.018, 0, 0)));
    blade.position.copy(neckPoint);
    blade.quaternion.setFromUnitVectors(v(1, 0, 0), dir);
    blade.rotateX(Math.PI / 2);
    paddleWood.opacity = 1;
    blade.material = paddleWood;
    return { tip: neckPoint.clone().addScaledVector(dir, 0.07), pull };
  };

  return { root, pose };
};
