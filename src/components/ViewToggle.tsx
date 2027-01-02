import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * "Detailed" is how the page always reads. "TL;DR" glides to the summary card,
 * and the switch returns to Detailed once the visitor scrolls past that card.
 */
/** `oneLine` keeps a longer label beside the switch on narrow phones. */
const ViewToggle = ({ label, targetId, oneLine = false }: { label: string; targetId: string; oneLine?: boolean }) => {
  const [tldr, setTldr] = useState(false);
  const stop = useRef<() => void>();

  useEffect(() => () => stop.current?.(), []);

  const toDetailed = () => {
    stop.current?.();
    setTldr(false);
  };

  const toSummary = () => {
    const card = document.getElementById(targetId);
    if (!card) return;
    stop.current?.();
    setTldr(true);
    let reached = false;
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) reached = true;
      else if (reached) toDetailed();
    }, { rootMargin: "-12% 0px -12% 0px" });
    watch.observe(card);
    stop.current = () => watch.disconnect();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const offset = window.innerWidth < 1024 ? 104 : 120;
    window.scrollTo({ top: card.getBoundingClientRect().top + window.scrollY - offset, behavior: still ? "auto" : "smooth" });
  };

  const size = oneLine ? "h-8 px-[clamp(9px,3.2vw,16px)] sm:px-4" : "h-8 px-4";

  return (
    <div className={`mb-10 flex items-center justify-between ${oneLine ? "gap-2 sm:gap-3" : "flex-wrap gap-3"}`}>
      <span className={`font-sans font-semibold uppercase text-muted-foreground ${oneLine ? "whitespace-nowrap text-[clamp(9.5px,2.9vw,12px)] tracking-[0.1em] sm:text-xs sm:tracking-[0.16em]" : "text-xs tracking-[0.16em]"}`}>{label}</span>
      <div role="group" aria-label="Case study detail level" className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-muted/60 p-1">
        <Button type="button" size="sm" variant={tldr ? "ghost" : "default"} aria-pressed={!tldr} onClick={toDetailed} className={size}>Detailed</Button>
        <Button type="button" size="sm" variant={tldr ? "default" : "ghost"} aria-pressed={tldr} onClick={toSummary} className={size}>TL;DR</Button>
      </div>
    </div>
  );
};

export default ViewToggle;
