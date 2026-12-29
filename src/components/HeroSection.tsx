import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import ResumeButton from "./ResumeButton";
import { cn } from "@/lib/utils";
import josephPortrait from "@/assets/joseph-portrait.jpg";
import { HeroDoodles } from "./Doodles";

const TYPE_STATIC = "A product designer with an engineering mindset, turning complex ideas into";
const TYPE_PHRASES = ["Clear product direction.", "Working prototypes.", "Products that ship.", "Intuitive interfaces."];
import pyramid from "@/assets/shape-pyramid.png";
import purpleSphere from "@/assets/shape-sphere-purple.png";
import blueCylinder from "@/assets/shape-cylinder-blue.png";
import mintStar from "@/assets/shape-star-mint.png";
import greenSphere from "@/assets/shape-sphere-green.png";
import yellowCube from "@/assets/shape-cube-yellow.png";

interface ShapeConfig {
  src: string;
  className: string;
  depth: number;
  floatDuration: number;
  floatDistance: number;
  baseRotate: number;
  hoverRotate: number;
  delay: number;
}

const SHAPES: ShapeConfig[] = [
  // Orange pyramid, top left
  { src: pyramid, className: "left-[2%] top-[2%] w-12 sm:w-24 md:w-32 lg:w-40", depth: 26, floatDuration: 5.2, floatDistance: 12, baseRotate: -6, hoverRotate: -14, delay: 0.5 },
  // Mint star, top right
  { src: mintStar, className: "right-[2%] top-[1%] w-11 sm:w-20 md:w-28 lg:w-36", depth: 34, floatDuration: 6.1, floatDistance: 10, baseRotate: 8, hoverRotate: 18, delay: 0.65 },
  // Purple sphere, mid left (overlaps the display type)
  { src: purpleSphere, className: "left-[1%] top-[31%] lg:top-[47%] w-12 sm:w-24 md:w-32 lg:w-40", depth: 40, floatDuration: 5.6, floatDistance: 9, baseRotate: 0, hoverRotate: 0, delay: 0.8 },
  // Green sphere, mid right
  { src: greenSphere, className: "right-[1%] top-[29%] lg:top-[44%] w-11 sm:w-20 md:w-28 lg:w-36", depth: 30, floatDuration: 6.6, floatDistance: 11, baseRotate: 0, hoverRotate: 0, delay: 0.95 },
  // Blue cylinder, bottom left
  { src: blueCylinder, className: "left-[3%] top-[47%] lg:left-[7%] lg:top-auto lg:bottom-[7%] w-12 sm:w-24 md:w-32 lg:w-40", depth: 24, floatDuration: 6.9, floatDistance: 10, baseRotate: 10, hoverRotate: -12, delay: 1.1 },
  // Yellow cube, bottom right
  { src: yellowCube, className: "right-[3%] top-[45%] lg:right-[8%] lg:top-auto lg:bottom-[8%] w-12 sm:w-24 md:w-32 lg:w-40", depth: 36, floatDuration: 5.9, floatDistance: 12, baseRotate: -8, hoverRotate: 16, delay: 1.25 },
];

interface FloatShapeProps extends ShapeConfig {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}

const FloatShape = ({ src, className, depth, floatDuration, floatDistance, baseRotate, hoverRotate, delay, pointerX, pointerY }: FloatShapeProps) => {
  const x = useTransform(pointerX, (v) => v * depth);
  const y = useTransform(pointerY, (v) => v * depth);
  return (
    <motion.div
      className={cn("absolute z-20", className)}
      style={{ x, y, rotate: baseRotate }}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.img
        src={src}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="h-auto w-full select-none"
        animate={{ y: [0, -floatDistance, 0] }}
        transition={{ duration: floatDuration, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{
          scale: 1.22,
          rotate: hoverRotate,
          transition: { type: "spring", stiffness: 300, damping: 10 },
        }}
      />
    </motion.div>
  );
};

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  // Typewriter for the rotating orange phrases (types → holds → deletes → next phrase)
  const [typePhrase, setTypePhrase] = useState(TYPE_PHRASES[0]);
  useEffect(() => {
    let phraseIndex = 0;
    let chars = TYPE_PHRASES[0].length;
    let mode: "hold" | "deleting" | "typing" = "hold";
    let timer: number;
    const tick = () => {
      const phrase = TYPE_PHRASES[phraseIndex];
      if (mode === "hold") {
        timer = window.setTimeout(() => { mode = "deleting"; tick(); }, 2200);
      } else if (mode === "deleting") {
        chars -= 1;
        setTypePhrase(phrase.slice(0, Math.max(chars, 0)));
        if (chars <= 0) {
          phraseIndex = (phraseIndex + 1) % TYPE_PHRASES.length;
          mode = "typing";
          timer = window.setTimeout(tick, 350);
        } else {
          timer = window.setTimeout(tick, 22);
        }
      } else {
        const next = TYPE_PHRASES[phraseIndex];
        chars += 1;
        setTypePhrase(next.slice(0, chars));
        if (chars >= next.length) {
          mode = "hold";
          timer = window.setTimeout(tick, 2200);
        } else {
          timer = window.setTimeout(tick, 45);
        }
      }
    };
    timer = window.setTimeout(tick, 2200);
    return () => window.clearTimeout(timer);
  }, []);

  // Cursor parallax (desktop / fine pointers only)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 18, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 18, mass: 0.6 });

  // Portrait card tilt follows the cursor, resting with the right side slightly back
  const cardRotateX = useSpring(useTransform(smoothY, (v) => v * -7 + 2), { stiffness: 120, damping: 16 });
  const cardRotateY = useSpring(useTransform(smoothX, (v) => v * 9 - 6), { stiffness: 120, damping: 16 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const section = sectionRef.current;
    if (!section) return;
    const handleMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      pointerX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
      pointerY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    const handleLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };
    section.addEventListener("pointermove", handleMove);
    section.addEventListener("pointerleave", handleLeave);
    return () => {
      section.removeEventListener("pointermove", handleMove);
      section.removeEventListener("pointerleave", handleLeave);
    };
  }, [pointerX, pointerY]);

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-16"
    >
      <HeroDoodles />

      {/* Floating 3D shapes — idle float, cursor parallax, hover micro-interactions */}
      {SHAPES.map((shape) => (
        <FloatShape key={shape.src} {...shape} pointerX={smoothX} pointerY={smoothY} />
      ))}

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.h1
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-semibold text-foreground leading-tight tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Hi, I&rsquo;m{" "}
          <span className="font-bold">
            <span className="not-italic">J</span>
            <span className="italic">oseph</span>
          </span>
          !
        </motion.h1>

        {/* Typewriter headline — deliberate, readable, orange rotating phrases */}
        <motion.p
          className="mt-5 max-w-xl text-sm sm:text-base md:text-lg text-foreground/80 font-sans leading-relaxed"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
        >
          {TYPE_STATIC}{" "}
          <span className="text-warm font-medium whitespace-nowrap">
            {typePhrase}
            <motion.span
              aria-hidden="true"
              className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] bg-warm"
              animate={{ opacity: [1, 1, 0, 0] }}
              transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
            />
          </span>
        </motion.p>

        {/* Portrait + rotating descriptor type */}
        <div
          className="relative mt-6 flex w-full items-center justify-center md:mt-8"
        >
          {/* Portrait card — asymmetric corners, slight resting tilt, follows the cursor on desktop */}
          <motion.div
            className="relative z-10"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            style={{ perspective: 900 }}
          >
            <motion.div
              className="portrait-edge relative w-52 overflow-hidden sm:w-64 md:w-80 lg:w-[22rem]"
              style={{
                rotate: 2,
                rotateX: cardRotateX,
                rotateY: cardRotateY,
                transformStyle: "preserve-3d",
                borderRadius: "2.75rem 2.75rem 0.9rem 2.75rem",
              }}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
            >
              <img
                src={josephPortrait}
                alt="Joseph Sanyaolu"
                className="aspect-square w-full object-cover object-[center_30%]"
              />
            </motion.div>
          </motion.div>
        </div>

        <motion.p
          className="mt-7 max-w-md text-balance font-sans text-base font-medium leading-relaxed text-foreground md:max-w-2xl md:text-xl"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
        >
          I help founders, CEOs and brands build impactful digital products, improve experiences, automate workflows and grow through design, AI and technology.
        </motion.p>

        <motion.div
          className="mt-6 flex flex-col items-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4, ease: "easeOut" }}
        >
          <Button asChild size="lg" className="gap-2 rounded-full px-8">
            <Link to="/contact">Let&rsquo;s Work Together!</Link>
          </Button>
          <ResumeButton className="gap-2 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
