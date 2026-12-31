// What the goldfish has to swim under: photos, videos, cards and solid sections, and (partly) words.

export interface Frame {
  el: Element;
  radius: number;
}

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  r: number;
}

const WORDS = "h1,h2,h3,h4,h5,p,li,dt,dd,blockquote,figcaption,label,a,button";
const SOLID_TAGS = /^(IMG|VIDEO|IFRAME|INPUT|TEXTAREA|SELECT|BUTTON|TABLE)$/;

const alphaOf = (color: string) => {
  if (color === "transparent") return 0;
  const parts = color.match(/[\d.]+/g);
  return !parts ? 0 : parts.length > 3 ? Number(parts[3]) : 1;
};

export const collectFrames = (root: Element) => {
  const page = getComputedStyle(document.body).backgroundColor;
  const frames: Frame[] = [];
  const words: Element[] = [];
  const plain: Frame[] = []; // whole sections of one colour, which the fish may cross now and then
  const walk = (el: Element) => {
    if (el.tagName === "FOOTER" || el.hasAttribute("data-navbar")) return; // the footer is open sea
    const s = getComputedStyle(el);
    if (s.display === "none" || s.visibility === "hidden") return;
    if (s.pointerEvents === "none") return; // glows and other decoration are just light on the water
    const solid =
      SOLID_TAGS.test(el.tagName) ||
      s.backgroundImage.includes("url(") ||
      (alphaOf(s.backgroundColor) > 0.04 && s.backgroundColor !== page) ||
      (parseFloat(s.borderTopWidth) > 0 && parseFloat(s.borderLeftWidth) > 0 && alphaOf(s.borderTopColor) > 0.04);
    if (solid && el.tagName === "SECTION" && !s.backgroundImage.includes("url(")) {
      plain.push({ el, radius: 0 });
    } else if (solid) {
      frames.push({ el, radius: parseFloat(s.borderTopLeftRadius) || 0 });
      return;
    }
    if (el.matches(WORDS)) words.push(el);
    for (const child of el.children) walk(child);
  };
  for (const child of root.children) walk(child);
  return { frames, words, plain };
};

/** Boxes of the given elements that are on screen. */
export const onScreen = (items: { el: Element; radius: number }[], width: number, height: number): Box[] => {
  const out: Box[] = [];
  for (const { el, radius } of items) {
    const r = el.getBoundingClientRect();
    if (r.width < 16 || r.height < 8 || r.bottom < 0 || r.top > height || r.right < 0 || r.left > width) continue;
    out.push({ x: r.left, y: r.top, w: r.width, h: r.height, r: Math.min(radius, r.width / 2, r.height / 2) });
  }
  return out;
};

export const inside = (boxes: Box[], x: number, y: number, pad = 0) =>
  boxes.some((b) => x > b.x - pad && x < b.x + b.w + pad && y > b.y - pad && y < b.y + b.h + pad);

/** Rubs out whatever was drawn where the boxes are, so it reads as passing underneath. */
export const passUnder = (ctx: CanvasRenderingContext2D, boxes: Box[], strength: number) => {
  if (!boxes.length) return;
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = `rgba(0,0,0,${strength})`;
  ctx.beginPath();
  for (const b of boxes) {
    if (b.r && ctx.roundRect) ctx.roundRect(b.x, b.y, b.w, b.h, b.r);
    else ctx.rect(b.x, b.y, b.w, b.h);
  }
  ctx.fill();
  ctx.restore();
};
