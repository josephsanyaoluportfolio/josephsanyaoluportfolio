import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { GRAPHIC_FOLDER_ID } from "@/data/links";

// Drop image files into src/assets/graphic-design and they appear here
const files = import.meta.glob("@/assets/graphic-design/*.{png,jpg,jpeg,webp,gif}", { eager: true, import: "default" }) as Record<string, string>;
const designs = Object.keys(files).sort().map((key) => files[key]);

const GraphicDesign = () => {
  const [index, setIndex] = useState<number | null>(null);
  const touch = useRef(0);
  const step = (d: number) => setIndex((i) => (i === null ? i : (i + d + designs.length) % designs.length));

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  return (
    <main className="mx-auto max-w-6xl px-6 py-14">
      <Link to="/about" className="mb-8 flex w-fit items-center gap-2 font-sans text-sm text-muted-foreground hover:text-foreground"><ArrowLeft size={14} /> Back to About</Link>
      <SectionLabel>Visual work</SectionLabel>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-foreground md:text-5xl">Graphic Design</h1>
      <p className="mb-10 mt-4 max-w-xl font-sans leading-relaxed text-muted-foreground">A selection of visual identities, creative designs, and graphic design work exploring different styles, ideas, and visual directions.</p>

      {designs.length > 0 ? (
        <div className="columns-2 gap-4 md:columns-3">
          {designs.map((src, i) => (
            <motion.button key={src} type="button" onClick={() => setIndex(i)} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl border border-border transition-shadow hover:shadow-xl">
              <img src={src} alt={`Graphic design ${i + 1}`} loading="lazy" className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]" />
            </motion.button>
          ))}
        </div>
      ) : (
        <>
          <iframe
            src={`https://drive.google.com/embeddedfolderview?id=${GRAPHIC_FOLDER_ID}#grid`}
            title="Graphic design work"
            className="h-[70svh] w-full rounded-2xl border border-border bg-card"
          />
          <a href={`https://drive.google.com/drive/folders/${GRAPHIC_FOLDER_ID}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 font-sans text-xs text-muted-foreground hover:text-foreground">
            Can't see the designs? Open the folder <ExternalLink size={12} />
          </a>
        </>
      )}

      <Dialog open={index !== null} onOpenChange={(open) => !open && setIndex(null)}>
        <DialogContent
          className="flex max-h-[92svh] w-[96vw] max-w-4xl flex-col items-center gap-3 p-4"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 40) step(d < 0 ? 1 : -1); }}
        >
          <DialogTitle className="sr-only">Design preview</DialogTitle>
          <DialogDescription className="sr-only">Use the arrows or swipe to move between designs.</DialogDescription>
          {index !== null && <img src={designs[index]} alt={`Graphic design ${index + 1}`} className="max-h-[74svh] w-auto max-w-full object-contain" />}
          <div className="flex items-center gap-4">
            <button type="button" aria-label="Previous design" onClick={() => step(-1)} className="rounded-full border border-border p-2 hover:bg-muted"><ChevronLeft size={18} /></button>
            <span className="font-sans text-xs tabular-nums text-muted-foreground">{(index ?? 0) + 1} / {designs.length}</span>
            <button type="button" aria-label="Next design" onClick={() => step(1)} className="rounded-full border border-border p-2 hover:bg-muted"><ChevronRight size={18} /></button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
};

export default GraphicDesign;
