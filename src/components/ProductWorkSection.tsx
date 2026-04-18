import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionLabel from "./SectionLabel";

import glass1 from "@/assets/glassrow-1.png";
import glass2 from "@/assets/glassrow-2.png";
import glass3 from "@/assets/glassrow-3.png";
import glass4 from "@/assets/glassrow-4.png";
import glass5 from "@/assets/glassrow-5.png";
import glass7 from "@/assets/glassrow-7.png";
import glass8 from "@/assets/glassrow-8.png";
import ncNavApp from "@/assets/nc-navapp.png";
import luxeUi from "@/assets/vibed-ui-screens.png";
import giovanniUi from "@/assets/dijos-ui-screens.png";

interface ProductWorkItem {
  id: string;
  title: string;
  context: string;
  focus: string;
  cover: string;
  images: string[];
  description: string;
  decision?: string;
}

const productWork: ProductWorkItem[] = [
  {
    id: "glassrow-deck",
    title: "GlassRow Security pitch deck",
    context: "AR powered platform for large-scale security monitoring.",
    focus: "Improved real-time visibility and response coordination.",
    cover: glass1,
    images: [glass1, glass2, glass3, glass4, glass5, glass7, glass8],
    description: "Pitch deck design for GlassRow Security covering brand introduction, expertise, services, team, and recognition.",
    decision: "Used a confident editorial layout with strong dark and light contrast to communicate trust and technical authority.",
  },
  {
    id: "luxe-transformation",
    title: "Luxe Transformation website",
    context: "Platform for premium home upgrades and services.",
    focus: "Streamlined service discovery and high-value conversions.",
    cover: luxeUi,
    images: [luxeUi],
    description: "Marketing website design for Luxe Transformation focused on premium home services, lead capture, and conversion.",
    decision: "Built an editorial layout with generous spacing so premium services feel curated and intentional.",
  },
  {
    id: "nc-navapp",
    title: "NC NavApp",
    context: "Real-time navigation and journey planning platform.",
    focus: "Reduced decision friction in route planning and navigation.",
    cover: ncNavApp,
    images: [ncNavApp],
    description: "Marketing site for NC NavApp covering hero, value proposition, and app store distribution.",
    decision: "Anchored the hero around a single clear navigation promise to reduce cognitive load on first visit.",
  },
  {
    id: "giovanni-webinar",
    title: "Giovanni by Sujimoto Webinar",
    context: "Luxury real estate platform for premium living and investment.",
    focus: "Enhanced property discovery and investment clarity.",
    cover: giovanniUi,
    images: [giovanniUi],
    description: "Webinar and brand presentation design for Giovanni by Sujimoto focused on premium real estate positioning.",
    decision: "Used refined typography and warm contrast to reinforce a luxury, investor-grade tone.",
  },
];

const ProductWorkSection = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);

  const active = productWork.find((p) => p.id === activeId) ?? null;

  const openItem = useCallback((id: string) => {
    setActiveId(id);
    setImageIndex(0);
  }, []);

  const closeItem = useCallback(() => {
    setActiveId(null);
    setImageIndex(0);
  }, []);

  const next = useCallback(() => {
    if (!active) return;
    setImageIndex((i) => (i + 1) % active.images.length);
  }, [active]);

  const prev = useCallback(() => {
    if (!active) return;
    setImageIndex((i) => (i - 1 + active.images.length) % active.images.length);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeItem();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, closeItem, next, prev]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };
  const onTouchEnd = () => {
    if (Math.abs(touchDeltaX.current) > 40) {
      if (touchDeltaX.current < 0) next();
      else prev();
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
  };

  return (
    <section className="border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <SectionLabel>Product Work</SectionLabel>
        <h2 className="font-serif text-3xl font-semibold text-foreground mt-3 mb-8">
          Product Work
        </h2>
        <p className="text-muted-foreground font-sans mb-12 max-w-xl">
          A selection of shipped product interfaces, visual systems, and design outputs.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productWork.map((item, i) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => openItem(item.id)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group text-left rounded-lg border border-border bg-card overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-accent/30 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] bg-muted overflow-hidden">
                <img
                  src={item.cover}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-1">
                  {item.context}
                </p>
                <p className="text-xs text-muted-foreground font-sans">{item.focus}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-sm p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeItem}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                closeItem();
              }}
              aria-label="Close"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-muted/80 transition-colors z-10"
            >
              <X size={18} className="text-foreground" />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-5xl max-h-[90vh] flex flex-col gap-4 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="relative bg-muted rounded-lg overflow-hidden border border-border"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
              >
                <img
                  src={active.images[imageIndex]}
                  alt={`${active.title} ${imageIndex + 1}`}
                  className="w-full h-auto max-h-[70vh] object-contain bg-card select-none"
                  draggable={false}
                />

                {active.images.length > 1 && (
                  <>
                    <button
                      onClick={prev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-card/90 border border-border flex items-center justify-center hover:bg-card transition-colors"
                    >
                      <ChevronLeft size={18} className="text-foreground" />
                    </button>
                    <button
                      onClick={next}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-card/90 border border-border flex items-center justify-center hover:bg-card transition-colors"
                    >
                      <ChevronRight size={18} className="text-foreground" />
                    </button>
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                      {active.images.map((_, idx) => (
                        <span
                          key={idx}
                          className={`h-1.5 rounded-full transition-all ${
                            idx === imageIndex ? "w-6 bg-foreground" : "w-1.5 bg-foreground/40"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="px-1 pb-2">
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">
                  {active.title}
                </h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-2">
                  {active.description}
                </p>
                {active.decision && (
                  <p className="text-sm text-foreground font-sans leading-relaxed">
                    <span className="font-medium">Focus:</span> {active.decision}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProductWorkSection;
