import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * "Detailed" is how the page always reads. "TL;DR" glides to the summary card,
 * and the switch returns to Detailed once the visitor scrolls past that card.
 */
const ViewToggle = ({ label, targetId }: { label: string; targetId: string }) => {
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

  return (
    <div className="mb-10 flex flex-wrap items-center justify-between gap-3">
      <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{label}</span>
      <div role="group" aria-label="Case study detail level" className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/60 p-1">
        <Button type="button" size="sm" variant={tldr ? "ghost" : "default"} aria-pressed={!tldr} onClick={toDetailed} className="h-8 px-4">Detailed</Button>
        <Button type="button" size="sm" variant={tldr ? "default" : "ghost"} aria-pressed={tldr} onClick={toSummary} className="h-8 px-4">TL;DR</Button>
      </div>
    </div>
  );
};

export default ViewToggle;
