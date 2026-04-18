import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionLabel from "./SectionLabel";

import paytalUi from "@/assets/paytal-ui-screens.png";
import vibedUi from "@/assets/vibed-ui-screens.png";
import dijosUi from "@/assets/dijos-ui-screens.png";
import emozioniUi from "@/assets/emozioni-ui-screens.png";
import shootyUi from "@/assets/shooty-ui-screens.png";
import paytalSystem from "@/assets/paytal-design-system.png";
import vibedSystem from "@/assets/vibed-design-system.png";
import dijosSystem from "@/assets/dijos-design-system.png";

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
    id: "paytal-screens",
    title: "Paytal Mobile Screens",
    context: "Fintech mobile interface for budgeting and tracking.",
    focus: "Visual hierarchy and clarity across 70+ screens.",
    cover: paytalUi,
    images: [paytalUi, paytalSystem],
    description: "A selection of shipped mobile screens for the Paytal fintech app, focused on clear financial summaries and structured spending insights.",
    decision: "Prioritized scannable typography and minimal chrome so users can interpret balances at a glance.",
  },
  {
    id: "vibed-ui",
    title: "Vibed Event Interface",
    context: "Event discovery and social ticketing flows.",
    focus: "Card systems and discovery layouts.",
    cover: vibedUi,
    images: [vibedUi, vibedSystem],
    description: "Shipped UI explorations for Vibed covering discovery, event details, and ticket purchase patterns.",
    decision: "Used a soft, image first card system to make event browsing feel inviting and editorial.",
  },
  {
    id: "dijos-ordering",
    title: "Dijos Ordering UI",
    context: "Food ordering and checkout interface.",
    focus: "Reducing friction in cart and checkout.",
    cover: dijosUi,
    images: [dijosUi, dijosSystem],
    description: "Production interface work for Dijos covering menu browsing, cart, and order tracking.",
    decision: "Collapsed checkout into a single scrollable surface to reduce drop off on mobile.",
  },
  {
    id: "emozioni-edu",
    title: "Emozioni Learning UI",
    context: "Edtech interface for emotional learning.",
    focus: "Friendly, accessible learning patterns.",
    cover: emozioniUi,
    images: [emozioniUi],
    description: "Interface work for Emozioni focusing on lesson flows and progress states for younger learners.",
    decision: "Balanced playful illustration with a calm grid so the experience stays focused and accessible.",
  },
  {
    id: "shooty-referral",
    title: "Shooty Referral Flows",
    context: "Referral and rewards interface.",
    focus: "Onboarding and reward visualization.",
    cover: shootyUi,
    images: [shootyUi],
    description: "Shipped screens covering Shooty's referral onboarding, share flows, and reward tracking.",
    decision: "Made the reward state the hero of every screen so users always know their next milestone.",
  },
  {
    id: "design-systems",
    title: "Component & Design Systems",
    context: "Reusable component libraries across products.",
    focus: "Tokens, components, and consistency.",
    cover: paytalSystem,
    images: [paytalSystem, vibedSystem, dijosSystem],
    description: "Snapshots of design systems built across multiple products covering color tokens, typography scales, and core components.",
    decision: "Standardized spacing and elevation tokens so teams could ship consistent UI faster.",
  },
];

const ProductWorkSection = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [imageIndex, setImageIndex] = useState(0);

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

  return (
    <section className="border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <SectionLabel>Product Work</SectionLabel>
        <h2 className="font-serif text-3xl font-semibold text-foreground mt-3 mb-3">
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
              <div className="relative bg-muted rounded-lg overflow-hidden border border-border">
                <img
                  src={active.images[imageIndex]}
                  alt={`${active.title} ${imageIndex + 1}`}
                  className="w-full h-auto max-h-[70vh] object-contain bg-card"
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
