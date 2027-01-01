import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import Reveal from "./Reveal";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Counts up to `value` the first time it scrolls into view. */
const CountUp = ({ value, suffix = "", decimals = 1 }: { value: number; suffix?: string; decimals?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(prefersReducedMotion() ? value : 0);

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    const controls = animate(0, value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(decimals).replace(/\.0$/, "")}
      {suffix}
    </span>
  );
};

const proofNumbers = [
  {
    value: 40,
    suffix: "+",
    decimals: 0,
    label: "Shipped product experiences",
    annotation: "fintech, SaaS & eCommerce",
  },
  {
    value: 2020,
    suffix: "",
    decimals: 0,
    static: true,
    label: "Designing products since",
    annotation: "graphic design since 2016",
  },
  {
    value: 1.6,
    suffix: "k+",
    decimals: 1,
    label: "Users reached in Italy",
    annotation: "Emozioni in Movimento",
  },
];

const proofChips = [
  { value: "32%", note: "annual revenue increase with landing-page optimisation · SUJIMOTO" },
  { value: "62%", note: "increase in referrals · Vibed EU" },
  { value: "38%", note: "increase in engagement · Yelen" },
  { value: "9,000+", note: "registered sellers on the platform · Yelen" },
];

/** Hand-drawn style annotation: small rotated serif note with a curly arrow. */
const Annotation = ({ children }: { children: React.ReactNode }) => (
  <span className="mt-2 inline-flex items-center gap-1.5 -rotate-2 text-xs font-serif italic text-muted-foreground md:text-sm">
    <svg viewBox="0 0 24 16" className="h-3.5 w-5 text-warm" fill="none" aria-hidden="true">
      <path d="M1 3 C 8 12, 14 12, 20 8 M20 8 l-4 -1.2 M20 8 l-1.4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
    {children}
  </span>
);

const ProofPoints = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 md:py-20" aria-label="Proof points">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground font-sans">
          Proof, not promises
        </p>
        <p className="mt-5 max-w-3xl font-serif text-2xl font-semibold leading-[1.6] text-foreground md:text-4xl md:leading-[1.6]">
          I design products that{" "}
          <span className="thin-underline font-bold">ship</span>,{" "}
          <span className="thin-underline font-bold">scale</span>, and{" "}
          <span className="text-highlight whitespace-nowrap">earn user trust</span> — measured by
          the outcomes they create.
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3 md:mt-16">
        {proofNumbers.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: i * 0.09, ease: "easeOut" }}
            className="flex flex-col border-l-2 border-warm/60 pl-5"
          >
            <span className="font-serif text-5xl font-bold text-foreground md:text-6xl">
              {"static" in item ? item.value : <CountUp value={item.value} suffix={item.suffix} decimals={item.decimals} />}
            </span>
            <span className="mt-2 text-sm font-medium text-foreground font-sans">{item.label}</span>
            <Annotation>{item.annotation}</Annotation>
          </motion.div>
        ))}
      </div>

      <Reveal delay={0.1}>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 md:mt-14">
          {proofChips.map((chip) => (
            <li key={chip.note} className="flex items-baseline gap-2 text-sm font-sans text-muted-foreground">
              <span className="font-serif text-lg font-semibold text-warm">{chip.value}</span>
              {chip.note}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
};

export default ProofPoints;
