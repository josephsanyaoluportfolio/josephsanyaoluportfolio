import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const NAME = "Joseph".split("");

/** Footer signature: letters rise in each time it is reached, then ripple and sweep with colour. */
const AnimatedName = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const still = useReducedMotion();

  return (
    <div ref={ref} role="img" aria-label="Joseph" className="mt-6 flex w-full select-none justify-center overflow-hidden pt-[4vw] leading-none">
      {NAME.map((letter, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={false}
          animate={still || inView ? { y: "0%", opacity: 1, rotate: 0 } : { y: "110%", opacity: 0, rotate: 8 }}
          transition={{ delay: inView ? i * 0.09 : 0, type: "spring", stiffness: 140, damping: 13 }}
          whileHover={{ scale: 1.08, rotate: i % 2 ? 4 : -4 }}
        >
          <motion.span
            className="inline-block pb-[0.2em] font-serif text-[29vw] font-bold leading-[0.85] tracking-tighter"
            animate={
              inView && !still
                ? { y: ["0%", "-7%", "0%"], color: ["hsl(var(--foreground))", "hsl(var(--accent-warm))", "hsl(var(--foreground))"] }
                : { y: "0%", color: "hsl(var(--foreground))" }
            }
            transition={inView && !still ? { duration: 1.3, delay: 1.1 + i * 0.14, repeat: Infinity, repeatDelay: 1.8, ease: "easeInOut" } : { duration: 0.2 }}
          >
            {letter}
          </motion.span>
        </motion.span>
      ))}
    </div>
  );
};

export default AnimatedName;
