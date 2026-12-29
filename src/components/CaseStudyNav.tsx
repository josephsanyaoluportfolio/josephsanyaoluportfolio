import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export interface NavSection {
  id: string;
  label: string;
}

/**
 * Section list that lives inside the case study column, so it stays in view
 * while reading and leaves with the last section. It never reaches the footer.
 */
const useActiveSection = (sections: NavSection[]) => {
  const [active, setActive] = useState(sections[0]?.id ?? "");
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4;
      let current = sections[0]?.id ?? "";
      sections.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      });
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [sections]);
  return active;
};

const jump = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const offset = window.innerWidth < 1024 ? 64 : 110;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: reduced ? "auto" : "smooth" });
};

const CaseStudyNav = ({ sections }: { sections: NavSection[] }) => {
  const active = useActiveSection(sections);
  const chips = useRef<HTMLDivElement>(null);
  const activeIndex = Math.max(0, sections.findIndex((s) => s.id === active));
  const bar = useRef<HTMLElement>(null);

  // While the bar is pinned to the top on small screens, the site header stays out of its way
  useEffect(() => {
    const update = () => {
      const el = bar.current;
      const pinned = !!el && el.offsetParent !== null && el.getBoundingClientRect().top <= 3;
      if (pinned !== document.documentElement.hasAttribute("data-casenav")) {
        document.documentElement.toggleAttribute("data-casenav", pinned);
        window.dispatchEvent(new Event("casenav"));
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.documentElement.removeAttribute("data-casenav");
      window.dispatchEvent(new Event("casenav"));
    };
  }, []);

  // Keep the current chip in view without moving the page
  useEffect(() => {
    const row = chips.current;
    const chip = row?.children[activeIndex] as HTMLElement | undefined;
    if (row && chip) row.scrollTo({ left: chip.offsetLeft - row.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [activeIndex]);

  return (
    <>
      {/* Desktop and landscape tablet */}
      <aside className="hidden lg:block">
        <nav aria-label="Case study sections" className="sticky top-28">
          <ul className="relative space-y-0.5 border-l border-border">
            {sections.map((s, i) => {
              const on = i === activeIndex;
              return (
                <li key={s.id} className="relative">
                  {on && (
                    <motion.span
                      layoutId="case-marker"
                      className="absolute -left-px inset-y-1 w-0.5 rounded-full bg-warm"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => jump(s.id)}
                    aria-current={on ? "true" : undefined}
                    className={`flex w-full items-baseline gap-3 py-1.5 pl-4 text-left font-sans text-[13px] transition-all duration-300 hover:translate-x-0.5 hover:text-foreground ${
                      on ? "font-semibold text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    <span className={`font-mono text-[10px] ${on ? "text-warm" : "text-muted-foreground/60"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* Phones and portrait tablet */}
      <nav
        ref={bar}
        aria-label="Case study sections"
        className="sticky top-0.5 z-30 -mx-6 border-y border-border bg-background/90 backdrop-blur-md md:-mx-8 lg:hidden"
      >
        <div ref={chips} className="no-scrollbar relative flex gap-2 overflow-x-auto px-4 py-2">
          {sections.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => jump(s.id)}
              aria-current={i === activeIndex ? "true" : undefined}
              className={`whitespace-nowrap rounded-full border px-3 py-1 font-sans text-[11px] transition-colors ${
                i === activeIndex
                  ? "border-foreground bg-foreground font-semibold text-background"
                  : "border-border text-muted-foreground"
              }`}
            >
              <span className="mr-1 font-mono text-[9px] text-warm">{String(i + 1).padStart(2, "0")}</span>
              {s.label}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
};

export default CaseStudyNav;
