import "@/styles/click.css";
import { useEffect } from "react";
import { playClick } from "@/lib/sound";

const CLICKABLE = 'a[href], button, [role="button"], summary';

// only the things that matter are heard: the navbar, project links and the main actions
const MAIN_ACTION = /\b(view|visit)\b|case study|live (site|project)|work together|get in touch|resume|send/i;
const isImportant = (el: Element) => {
  if (el.closest("[data-navbar]")) return true;
  if (el.closest("footer")) return false;
  if (el.getAttribute("href")?.includes("/work/")) return true;
  return MAIN_ACTION.test(`${el.textContent ?? ""} ${el.getAttribute("aria-label") ?? ""}`);
};

/** Important buttons and links give a click sound and a small ring where they were pressed. */
const ClickFeedback = () => {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest?.(CLICKABLE);
      if (!target || (target as HTMLButtonElement).disabled || !isImportant(target)) return;
      playClick(target.tagName === "A" ? "link" : "button");
      if (!event.clientX && !event.clientY) return; // keyboard press: sound only
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const ring = document.createElement("span");
      ring.className = "click-ring";
      ring.style.left = `${event.clientX}px`;
      ring.style.top = `${event.clientY}px`;
      document.body.appendChild(ring);
      window.setTimeout(() => ring.remove(), 600);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
};

export default ClickFeedback;
