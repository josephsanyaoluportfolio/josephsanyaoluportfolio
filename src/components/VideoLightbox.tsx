import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import MobileVideoPlayer from "./MobileVideoPlayer";

export interface VideoItem {
  full: string;
  poster?: string;
  label?: string;
}

interface VideoLightboxProps {
  open: boolean;
  items: VideoItem[];
  onClose: () => void;
}

const VideoLightbox = ({ open, items, onClose }: VideoLightboxProps) => {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (open) setIndex(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevTouchAction = document.body.style.touchAction;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.body.style.touchAction = "none";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.touchAction = prevTouchAction;
    };
  }, [open, onClose]);

  const go = (dir: "next" | "prev") => {
    setIndex((i) => {
      if (dir === "next") return Math.min(i + 1, items.length - 1);
      return Math.max(i - 1, 0);
    });
  };

  const multi = items.length > 1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center overscroll-contain touch-none"
          onTouchStart={(e) => {
            touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }}
          onTouchEnd={(e) => {
            if (!multi || !touchStart.current) return;
            const dx = e.changedTouches[0].clientX - touchStart.current.x;
            const dy = e.changedTouches[0].clientY - touchStart.current.y;
            touchStart.current = null;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
              go(dx < 0 ? "next" : "prev");
            }
          }}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
          >
            <X size={20} />
          </button>

          <div className="relative w-full flex-1 min-h-0 flex items-center justify-center overflow-hidden px-4">
            <div
              className="flex w-full h-full transition-transform duration-300 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {items.map((item, i) => (
                <div key={i} className="w-full h-full flex-shrink-0 flex items-center justify-center">
                  <MobileVideoPlayer
                    src={item.full}
                    poster={item.poster}
                    active={open && i === index}
                    onSwipe={multi ? go : undefined}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Label */}
          {items[index]?.label && (
            <div className="mt-2 mb-1 text-center text-white/90 font-sans text-sm">{items[index].label}</div>
          )}

          {/* Dots */}
          {multi && (
            <div className="mb-5 mt-1 flex items-center justify-center gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-6 bg-white" : "w-2 bg-white/40"
                  }`}
                />
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default VideoLightbox;
