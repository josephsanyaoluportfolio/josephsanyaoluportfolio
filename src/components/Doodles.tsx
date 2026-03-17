import { motion, type Easing } from "framer-motion";

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number) => ({
    pathLength: 1,
    opacity: 0.15,
    transition: {
      pathLength: { delay: i * 0.3, duration: 1.5, ease: "easeInOut" as Easing },
      opacity: { delay: i * 0.3, duration: 0.5 },
    },
  }),
};

export const HeroDoodles = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
    <motion.svg className="absolute top-8 right-12 w-32 h-32 text-accent" viewBox="0 0 100 100" fill="none" initial="hidden" animate="visible">
      <motion.circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1" variants={draw} custom={0} />
      <motion.circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" variants={draw} custom={1} />
    </motion.svg>

    <motion.svg className="absolute bottom-16 left-8 w-24 h-24 text-accent" viewBox="0 0 100 100" fill="none" initial="hidden" animate="visible">
      <motion.path d="M10 80 Q 30 10, 50 50 T 90 20" stroke="currentColor" strokeWidth="1" variants={draw} custom={0.5} />
    </motion.svg>

    <motion.svg className="absolute top-1/2 right-4 w-16 h-16 text-muted-foreground" viewBox="0 0 60 60" fill="none" initial="hidden" animate="visible">
      <motion.path d="M10 10 L50 10 L50 50 L10 50 Z" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" variants={draw} custom={1.2} />
    </motion.svg>

    <motion.svg className="absolute top-20 left-1/3 w-12 h-12 text-accent" viewBox="0 0 40 40" fill="none" initial="hidden" animate="visible">
      <motion.path d="M20 5 L23 15 L35 15 L26 22 L29 33 L20 26 L11 33 L14 22 L5 15 L17 15 Z" stroke="currentColor" strokeWidth="0.8" variants={draw} custom={1.8} />
    </motion.svg>
  </div>
);

export const SectionDoodle = ({ position = "right" }: { position?: "left" | "right" }) => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
    <motion.svg
      className={`absolute w-20 h-20 text-accent ${position === "right" ? "top-4 right-4" : "bottom-4 left-4"}`}
      viewBox="0 0 80 80" fill="none" initial="hidden" whileInView="visible" viewport={{ once: true }}
    >
      <motion.circle cx="40" cy="40" r="25" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 6" variants={draw} custom={0} />
    </motion.svg>
  </div>
);

export const ConnectDoodle = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
    <motion.svg className="absolute top-6 left-8 w-20 h-20 text-accent" viewBox="0 0 80 80" fill="none" initial="hidden" whileInView="visible" viewport={{ once: true }}>
      <motion.path d="M10 40 Q 40 10, 70 40 Q 40 70, 10 40" stroke="currentColor" strokeWidth="0.8" variants={draw} custom={0} />
    </motion.svg>
    <motion.svg className="absolute bottom-8 right-10 w-16 h-16 text-muted-foreground" viewBox="0 0 60 60" fill="none" initial="hidden" whileInView="visible" viewport={{ once: true }}>
      <motion.path d="M5 30 L30 5 L55 30 L30 55 Z" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 3" variants={draw} custom={0.5} />
    </motion.svg>
  </div>
);
