import { X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";

interface ImageLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  label?: string;
  children?: React.ReactNode;
}

const ImageLightbox = ({ isOpen, onClose, label, children }: ImageLightboxProps) => {
  const [zoom, setZoom] = useState(1);

  const handleZoomIn = useCallback(() => setZoom(z => Math.min(z + 0.25, 3)), []);
  const handleZoomOut = useCallback(() => setZoom(z => Math.max(z - 0.25, 0.5)), []);
  const handleReset = useCallback(() => setZoom(1), []);

  const handleClose = useCallback(() => {
    setZoom(1);
    onClose();
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/60 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="relative w-full max-w-4xl bg-background rounded-2xl border border-border overflow-hidden shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Controls */}
            <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
              <button onClick={handleZoomOut} className="w-9 h-9 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-muted transition-colors">
                <ZoomOut size={16} className="text-foreground" />
              </button>
              <button onClick={handleReset} className="w-9 h-9 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-muted transition-colors">
                <RotateCcw size={14} className="text-foreground" />
              </button>
              <button onClick={handleZoomIn} className="w-9 h-9 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-muted transition-colors">
                <ZoomIn size={16} className="text-foreground" />
              </button>
              <button onClick={handleClose} className="w-9 h-9 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-muted transition-colors">
                <X size={18} className="text-foreground" />
              </button>
            </div>
            <div className="overflow-auto max-h-[90vh]" style={{ cursor: zoom > 1 ? 'grab' : 'default' }}>
              <div style={{ transform: `scale(${zoom})`, transformOrigin: 'center center', transition: 'transform 0.2s ease' }}>
                {children ? (
                  children
                ) : (
                  <div className="aspect-[16/9] bg-muted flex items-center justify-center">
                    <span className="text-lg text-muted-foreground font-sans">{label}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ImageLightbox;
