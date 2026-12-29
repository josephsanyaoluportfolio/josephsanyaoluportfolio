import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import josephPortrait from "@/assets/joseph-portrait.jpg";

/** The card shape that used to sit in the home hero: drifts as you scroll, and tilts and catches light under a mouse. */
const AboutPortrait = () => {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 120, damping: 16 };
  const rotateX = useSpring(useTransform(py, (v) => v * -10), spring);
  const rotateY = useSpring(useTransform(px, (v) => v * 14 - 5), spring);
  const glare = useTransform([px, py], ([x, y]: number[]) =>
    `radial-gradient(circle at ${50 + x * 50}% ${50 + y * 50}%, rgba(255,255,255,0.35), transparent 55%)`);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [24, -24]);
  const sway = useTransform(scrollYProgress, [0, 1], still ? [2, 2] : [-1, 5]);

  return (
    <motion.div ref={ref} style={{ y: drift, perspective: 900 }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="group relative w-64 sm:w-72 md:w-full md:max-w-[24rem]">
      <span aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rotate-6 rounded-[2.75rem_2.75rem_0.9rem_2.75rem] border border-foreground/15 transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-5 group-hover:rotate-[9deg]" />
      <motion.div
        className="portrait-edge relative overflow-hidden"
        style={{ rotate: sway, rotateX, rotateY, transformStyle: "preserve-3d", borderRadius: "2.75rem 2.75rem 0.9rem 2.75rem" }}
        whileHover={{ scale: 1.03 }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          px.set(((e.clientX - r.left) / r.width) * 2 - 1);
          py.set(((e.clientY - r.top) / r.height) * 2 - 1);
        }}
        onPointerLeave={() => { px.set(0); py.set(0); }}
      >
        <img src={josephPortrait} alt="Joseph Sanyaolu" className="aspect-square w-full object-cover object-[center_30%]" />
        <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glare }} />
      </motion.div>
    </motion.div>
  );
};

export default AboutPortrait;
