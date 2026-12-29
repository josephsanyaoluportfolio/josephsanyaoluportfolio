import "@/styles/click.css";
import { useEffect } from "react";
import { playClick } from "@/lib/sound";

const CLICKABLE = 'a[href], button, [role="button"], summary';

/** Every button, project card and link gives a click sound and a small ring where it was pressed. */
const ClickFeedback = () => {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest?.(CLICKABLE);
      if (!target || (target as HTMLButtonElement).disabled) return;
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
