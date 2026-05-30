import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import GalleryLightbox from "./GalleryLightbox";

import monkey1 from "@/assets/monkeypost-1.jpg";
import monkey2 from "@/assets/monkeypost-2.jpg";
import monkey3 from "@/assets/monkeypost-3.jpg";
import monkey4 from "@/assets/monkeypost-4.jpg";
import monkey5 from "@/assets/monkeypost-5.jpg";
import monkey6 from "@/assets/monkeypost-6.jpg";

const slides = [monkey1, monkey2, monkey3, monkey4, monkey5, monkey6];

const MonkeyPostCard = () => {
  const [open, setOpen] = useState(false);

  // Preload images so the gallery shows instantly
  useEffect(() => {
    slides.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-6 pt-2 pb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <motion.button
          type="button"
          onClick={() => setOpen(true)}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="group block h-full text-left rounded-lg border border-border bg-card overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-accent/30"
        >
          <div className="aspect-[4/3] bg-muted flex items-center justify-center overflow-hidden">
            <img
              src={monkey1}
              alt="Monkey Post PWA"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
          <div className="p-6">
            <Badge variant="secondary" className="mb-3 font-sans text-xs rounded-full">
              AI Engineering
            </Badge>
            <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2 group-hover:text-accent transition-colors">
              Monkey Post PWA
            </h3>
            <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-4 line-clamp-4 md:line-clamp-3">
              A free community web app that randomly assigns 5 a-side football players without
              bias, manages match timing with vibration alerts, tracks goals and winning teams,
              and saves daily leaderboard progress while clearly determining who plays next.
            </p>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-accent group-hover:gap-2 transition-all font-sans">
              View design result <ArrowRight size={14} />
            </span>
          </div>
        </motion.button>
      </div>

      <GalleryLightbox open={open} slides={slides} title="Monkey Post PWA" onClose={() => setOpen(false)} />
    </section>
  );
};

export default MonkeyPostCard;
