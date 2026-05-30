import { useEffect, useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import GalleryLightbox from "./GalleryLightbox";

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
import glassrow1 from "@/assets/glassrow-1.jpg";
import glassrow2 from "@/assets/glassrow-2.jpg";
import glassrow3 from "@/assets/glassrow-3.jpg";
import glassrow4 from "@/assets/glassrow-4.jpg";
import glassrow5 from "@/assets/glassrow-5.jpg";
import glassrow6 from "@/assets/glassrow-6.jpg";
import glassrow7 from "@/assets/glassrow-7.jpg";
import glassrow8 from "@/assets/glassrow-8.jpg";
import detraveler1 from "@/assets/detraveler-1.jpg";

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
    description:
      "A Sujimoto concept enabling flexible renting and property ownership with ROI focused investment pathways for modern real estate users.",
    cover: giovanni1,
    slides: [giovanni1, giovanni2, giovanni3, giovanni4, giovanni5, giovanni6],
  },
  {
    id: "glassrow",
    title: "GlassRow",
    description:
      "A security agency delivering reliable, tech driven surveillance and strategic protection systems that ensure proactive safety and risk prevention.",
    cover: glassrow1,
    slides: [glassrow1, glassrow2, glassrow3, glassrow4, glassrow5, glassrow6, glassrow7, glassrow8],
  },
  {
    id: "luxe-transformation",
    title: "Luxe Transformation",
    description:
      "A platform for construction, renovation, and luxury interior upgrades, designed to simplify high end property transformation from planning to execution.",
    cover: luxe1,
    slides: [luxe1, luxe2],
  },
  {
    id: "detraveler",
    title: "De'Traveler",
    description:
      "A travel and exploration app that enables users to discover cities, unlock local deals, and earn rewards from real world dining and shopping experiences.",
    cover: detraveler1,
    slides: [detraveler1],
  },
  {
    id: "nc-nav-app",
    title: "NC Nav App",
    description:
      "A real time navigation and local experience app for North Carolina, helping users move, explore events, commute, and settle efficiently.",
    cover: ncNav1,
    slides: [ncNav1],
  },
  {
    id: "street-hustle",
    title: "Street Hustle Gaming UX",
    description:
      "A social street life simulation game where players choose careers, build progress paths, and compete or collaborate with friends across game modes.",
    cover: streetHustle1,
    slides: [streetHustle1],
  },
];

// Duplicate the list so the marquee can loop seamlessly.
const loopProjects = [...projects, ...projects];

const MoreUIProjects = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = projects.find((p) => p.id === activeId) || null;

  const scrollerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const inViewRef = useRef(false);
  const pausedRef = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Preload all slide images so the lightbox shows instantly
  useEffect(() => {
    projects.forEach((p) => {
      p.slides.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    });
  }, []);

  // Continuous right-to-left auto scroll using the native scroll position.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const SPEED = 0.6; // px per frame

    const tick = () => {
      const node = scrollerRef.current;
      if (node && inViewRef.current && !pausedRef.current && !activeId) {
        node.scrollLeft += SPEED;
        const half = node.scrollWidth / 2;
        if (node.scrollLeft >= half) node.scrollLeft -= half;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.15 }
    );
    io.observe(el);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      io.disconnect();
    };
  }, [activeId]);

  // Keep the manual scroll position inside the loop bounds.
  const handleScroll = useCallback(() => {
    const node = scrollerRef.current;
    if (!node) return;
    const half = node.scrollWidth / 2;
    if (node.scrollLeft >= half) node.scrollLeft -= half;
    else if (node.scrollLeft <= 0) node.scrollLeft += half;
  }, []);

  const pauseNow = useCallback(() => {
    pausedRef.current = true;
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  }, []);

  const resumeSoon = useCallback((delay = 2200) => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => {
      pausedRef.current = false;
    }, delay);
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-6 pt-4 pb-12">
      <div className="mb-6">
        <SectionLabel>More</SectionLabel>
        <p className="text-sm text-muted-foreground font-sans mt-3">
          Click cards to see projects or swipe for quick scanning.
        </p>
      </div>

      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        onMouseEnter={pauseNow}
        onMouseLeave={() => {
          pausedRef.current = false;
          if (resumeTimer.current) clearTimeout(resumeTimer.current);
        }}
        onTouchStart={pauseNow}
        onTouchEnd={() => resumeSoon()}
        onWheel={() => {
          pauseNow();
          resumeSoon();
        }}
        className="flex gap-5 overflow-x-auto pb-4 -mr-6 pr-6 no-scrollbar"
        style={{ scrollbarWidth: "none" }}
      >
        {loopProjects.map((p, i) => (
          <button
            key={p.id + "-" + i}
            type="button"
            onClick={() => setActiveId(p.id)}
            className="group shrink-0 w-[260px] md:w-[300px] text-left rounded-lg border border-border bg-card overflow-hidden hover:shadow-lg hover:border-accent/30 transition-all"
          >
            <div className="aspect-[4/3] bg-muted overflow-hidden">
              <img
                src={p.cover}
                alt={p.title}
                draggable={false}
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
          </button>
        ))}
      </div>

      <GalleryLightbox
        open={!!active}
        slides={active?.slides ?? []}
        title={active?.title ?? ""}
        onClose={() => setActiveId(null)}
      />
    </section>
  );
};

export default MoreUIProjects;
