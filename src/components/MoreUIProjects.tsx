import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionLabel from "./SectionLabel";

import paytalScreens from "@/assets/paytal-ui-screens.png";
import vibedScreens from "@/assets/vibed-ui-screens.png";
import shootyScreens from "@/assets/shooty-ui-screens.png";
import dijosScreens from "@/assets/dijos-ui-screens.png";
import emozioniScreens from "@/assets/emozioni-ui-screens.png";
import paytalUx from "@/assets/paytal-ux-highlight.png";
import vibedUx from "@/assets/vibed-ux-highlight.png";
import shootyUx from "@/assets/shooty-ux-highlight.png";
import dijosUx from "@/assets/dijos-ux-highlight.png";

interface MiniProject {
  id: string;
  title: string;
  category: string;
  cover: string;
  slides: string[];
}

const projects: MiniProject[] = [
  {
    id: "fintech-explorations",
    title: "Fintech Flow Explorations",
    category: "Mobile UI",
    cover: paytalUx,
    slides: [paytalUx, paytalScreens],
  },
  {
    id: "social-matching",
    title: "Social Matching Concepts",
    category: "Mobile UI",
    cover: vibedUx,
    slides: [vibedUx, vibedScreens],
  },
  {
    id: "growth-referral",
    title: "Growth & Referral UI",
    category: "Web UI",
    cover: shootyUx,
    slides: [shootyUx, shootyScreens],
  },
  {
    id: "ordering-experience",
    title: "Ordering Experience Studies",
    category: "Mobile UI",
    cover: dijosUx,
    slides: [dijosUx, dijosScreens, emozioniScreens],
  },
];

const MoreUIProjects = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const active = projects.find(p => p.id === activeId) || null;

  const close = useCallback(() => {
    setActiveId(null);
    setSlideIndex(0);
  }, []);

  const next = useCallback(() => {
    if (!active) return;
    setSlideIndex(i => (i + 1) % active.slides.length);
  }, [active]);

  const prev = useCallback(() => {
    if (!active) return;
    setSlideIndex(i => (i - 1 + active.slides.length) % active.slides.length);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close, next, prev]);

  return (
    <section className="max-w-6xl mx-auto px-6 pb-20">
      <div className="flex items-end justify-between mb-6">
        <div>
          <SectionLabel>More</SectionLabel>
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mt-3">
            More UI Explorations
          </h2>
          <p className="text-sm text-muted-foreground font-sans mt-2 max-w-xl">
            Smaller UI studies and design concepts. Tap a card to slide through the screens.
          </p>
        </div>
        <span className="hidden md:inline text-xs text-muted-foreground font-sans">Scroll →</span>
      </div>

      <div
        className="flex gap-5 overflow-x-auto pb-4 -mx-6 px-6 snap-x snap-mandatory"
        style={{ scrollbarWidth: "thin" }}
      >
        {projects.map((p, i) => (
          <motion.button
            key={p.id}
            type="button"
            onClick={() => { setActiveId(p.id); setSlideIndex(0); }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="group shrink-0 snap-start w-[260px] md:w-[300px] text-left rounded-lg border border-border bg-card overflow-hidden hover:shadow-lg hover:border-accent/30 transition-all"
          >
            <div className="aspect-[4/3] bg-muted overflow-hidden">
              <img
                src={p.cover}
                alt={p.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
            <div className="p-4">
              <span className="inline-block text-[10px] uppercase tracking-wider text-muted-foreground font-sans mb-1">
                {p.category}
              </span>
              <h3 className="font-serif text-lg text-card-foreground group-hover:text-accent transition-colors">
                {p.title}
              </h3>
              <p className="text-xs text-muted-foreground font-sans mt-1">
                {p.slides.length} screens
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
            onClick={close}
          >
            <button
              onClick={(e) => { e.stopPropagation(); close(); }}
              aria-label="Close"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X size={20} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Previous"
              className="absolute left-4 md:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Next"
              className="absolute right-4 md:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight size={22} />
            </button>

            <div
              className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id + slideIndex}
                  src={active.slides[slideIndex]}
                  alt={`${active.title} - screen ${slideIndex + 1}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.25 }}
                  className="max-h-[78vh] w-auto max-w-full object-contain rounded-md shadow-2xl"
                />
              </AnimatePresence>
              <div className="mt-3 text-center text-white/80 font-sans text-sm">
                {active.title} — {slideIndex + 1} / {active.slides.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MoreUIProjects;
