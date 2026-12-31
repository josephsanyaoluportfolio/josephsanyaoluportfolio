// How much open space lies under the last thing on the page: the surf runs up to just below it.
export const measureReach = (canvas: HTMLElement) => {
  const footer = canvas.parentElement!;
  const page = footer.previousElementSibling;
  if (!page) return 60;
  const top = footer.getBoundingClientRect().top;
  let lowest = -Infinity;
  page.querySelectorAll("a,button,p,h1,h2,h3,h4,li,img,video,input,textarea").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) lowest = Math.max(lowest, r.bottom);
  });
  return Math.round(Math.max(56, Math.min(360, top - lowest - 4)));
};

/**
 * Where the canoe should paddle, in canvas pixels: in the open water below the links, and as far up
 * as needed to stay on screen, so he is there as soon as the reader reaches the footer.
 */
export const boatLane = (canvas: HTMLElement, preferred: number, length: number) => {
  const water = canvas.parentElement?.querySelector("[data-open-water]")?.getBoundingClientRect();
  if (!water) return preferred;
  const top = canvas.getBoundingClientRect().top;
  const highest = water.top - top + length * 0.16;
  const lowest = water.bottom - top - length * 0.2;
  const onScreen = window.innerHeight - top - length * 0.2;
  return Math.max(highest, Math.min(preferred, lowest, onScreen));
};
