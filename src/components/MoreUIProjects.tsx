import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionLabel from "./SectionLabel";

import giovanni1 from "@/assets/giovanni-1.jpg";
import giovanni2 from "@/assets/giovanni-2.jpg";
import giovanni3 from "@/assets/giovanni-3.jpg";
import giovanni4 from "@/assets/giovanni-4.jpg";
import giovanni5 from "@/assets/giovanni-5.jpg";
import giovanni6 from "@/assets/giovanni-6.jpg";
import luxe1 from "@/assets/luxe-1.jpg";
import luxe2 from "@/assets/luxe-2.jpg";
import ncNav1 from "@/assets/nc-nav-1.jpg";
import streetHustle1 from "@/assets/street-hustle-1.jpg";

interface MiniProject {
  id: string;
  title: string;
  description: string;
  cover: string;
  slides: string[];
}

const projects: MiniProject[] = [
  {
    id: "giovanni-pitch-deck",
    title: "Giovanni Pitch Deck",
    description: "A Sujimoto concept offering flexible renting and property ownership with ROI.",
    cover: giovanni1,
    slides: [giovanni1, giovanni2, giovanni3, giovanni4, giovanni5, giovanni6],
  },
  {
    id: "luxe-transformation",
    title: "Luxe Transformation",
    description: "Construction, renovation, and premium in home luxury upgrades.",
    cover: luxe1,
    slides: [luxe1, luxe2],
  },
  {
    id: "nc-nav-app",
    title: "NC Nav App",
    description: "Real time navigation for North Carolina, including transport, events, and local discovery.",
    cover: ncNav1,
    slides: [ncNav1],
  },
  {
    id: "street-hustle",
    title: "Street Hustle Gaming UX",
    description: "A street life game focused on career choices and playing with friends.",
    cover: streetHustle1,
    slides: [streetHustle1],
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
    // Lock background scroll while lightbox is open
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, close, next, prev]);

  // Touch swipe support
  const touchStartX = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) {
      if (dx < 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  return (
    <section className="max-w-6xl mx-auto px-6 pb-20">
      <div className="mb-6">
        <SectionLabel>More</SectionLabel>
        <p className="text-sm text-muted-foreground font-sans mt-3">
          Tap a card to slide through the screen.
        </p>
      </div>

      {/* Horizontal scroll - left edge aligns with section padding, right edge bleeds */}
      <div
        className="flex gap-5 overflow-x-auto pb-4 -mr-6 pr-6 snap-x snap-mandatory"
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
              <h3 className="font-serif text-lg text-card-foreground group-hover:text-accent transition-colors">
                {p.title}
              </h3>
              <p className="text-xs text-muted-foreground font-sans mt-1 leading-relaxed">
                {p.description}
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
              className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
            >
              <X size={20} />
            </button>

            {/* Always visible slide counter */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-white font-sans text-xs">
              {slideIndex + 1} / {active.slides.length}
            </div>

            {active.slides.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prev(); }}
                  aria-label="Previous"
                  className="absolute left-3 md:left-8 z-10 w-12 h-12 rounded-full bg-white/20 hover:bg-white/35 text-white flex items-center justify-center transition-colors backdrop-blur-sm shadow-lg"
                >
                  <ChevronLeft size={24} />
                </button>

                <button
                  onClick={(e) => { e.stopPropagation(); next(); }}
                  aria-label="Next"
                  className="absolute right-3 md:right-8 z-10 w-12 h-12 rounded-full bg-white/20 hover:bg-white/35 text-white flex items-center justify-center transition-colors backdrop-blur-sm shadow-lg"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}

            <div
              className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id + "-" + slideIndex}
                  src={active.slides[slideIndex]}
                  alt={`${active.title} - screen ${slideIndex + 1}`}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.25 }}
                  draggable={false}
                  className="max-h-[78vh] w-auto max-w-full object-contain rounded-md shadow-2xl select-none"
                />
              </AnimatePresence>
              <div className="mt-3 text-center text-white/80 font-sans text-sm">
                {active.title}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MoreUIProjects;
