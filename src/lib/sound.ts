let ctx: AudioContext | null = null;

/** A short, soft button click synthesised on the spot, so there is no audio file to load. */
export const playClick = (kind: "button" | "link" = "button") => {
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return;
  ctx ??= new Ctor();
  if (ctx.state === "suspended") void ctx.resume();
  const t = ctx.currentTime;

  // Body of the click: a quick falling tone
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(kind === "button" ? 1150 : 900, t);
  osc.frequency.exponentialRampToValueAtTime(kind === "button" ? 320 : 380, t + 0.06);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.22, t + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.1);

  // The snap at the start
  const noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.012), ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
  const snap = ctx.createBufferSource();
  const snapGain = ctx.createGain();
  snap.buffer = noise;
  snapGain.gain.value = 0.16;
  snap.connect(snapGain).connect(ctx.destination);
  snap.start(t);
};
