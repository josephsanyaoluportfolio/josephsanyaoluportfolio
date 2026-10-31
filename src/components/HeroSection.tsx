import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { cn } from "@/lib/utils";
import josephPortrait from "@/assets/joseph-portrait.png";
import { HeroDoodles } from "./Doodles";
import pyramid from "@/assets/shape-pyramid.png";
import purpleSphere from "@/assets/shape-sphere-purple.png";
import blueCylinder from "@/assets/shape-cylinder-blue.png";
import mintStar from "@/assets/shape-star-mint.png";
import greenSphere from "@/assets/shape-sphere-green.png";
import yellowCube from "@/assets/shape-cube-yellow.png";

const SURNAME = "SANYAOLU";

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
  { src: pyramid, className: "left-[3%] top-[9%] w-16 sm:w-24 md:w-32 lg:w-40", depth: 26, floatDuration: 5.2, floatDistance: 12, baseRotate: -6, hoverRotate: -14, delay: 0.5 },
  // Mint star, top right
  { src: mintStar, className: "right-[4%] top-[5%] w-14 sm:w-20 md:w-28 lg:w-36", depth: 34, floatDuration: 6.1, floatDistance: 10, baseRotate: 8, hoverRotate: 18, delay: 0.65 },
  // Purple sphere, mid left (overlaps the display type)
  { src: purpleSphere, className: "left-[1%] top-[47%] w-16 sm:w-24 md:w-32 lg:w-40", depth: 40, floatDuration: 5.6, floatDistance: 9, baseRotate: 0, hoverRotate: 0, delay: 0.8 },
  // Green sphere, mid right
  { src: greenSphere, className: "right-[2%] top-[44%] w-14 sm:w-20 md:w-28 lg:w-36", depth: 30, floatDuration: 6.6, floatDistance: 11, baseRotate: 0, hoverRotate: 0, delay: 0.95 },
  // Blue cylinder, bottom left
  { src: blueCylinder, className: "left-[7%] bottom-[7%] w-16 sm:w-24 md:w-32 lg:w-40", depth: 24, floatDuration: 6.9, floatDistance: 10, baseRotate: 10, hoverRotate: -12, delay: 1.1 },
  // Yellow cube, bottom right
  { src: yellowCube, className: "right-[8%] bottom-[8%] w-16 sm:w-24 md:w-32 lg:w-40", depth: 36, floatDuration: 5.9, floatDistance: 12, baseRotate: -8, hoverRotate: 16, delay: 1.25 },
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

const letterVariants = {
  hidden: { opacity: 0, y: "70%" },
  visible: (i: number) => ({
    opacity: 1,
    y: "0%",
    transition: { delay: i * 0.055, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);
  const typeInView = useInView(typeRef, { amount: 0.2, once: false });

  // Cursor parallax (desktop / fine pointers only)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 18, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 18, mass: 0.6 });

  // Portrait card tilt follows the cursor
  const cardRotateX = useSpring(useTransform(smoothY, (v) => v * -7), { stiffness: 120, damping: 16 });
  const cardRotateY = useSpring(useTransform(smoothX, (v) => v * 9), { stiffness: 120, damping: 16 });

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
          Hi, I&rsquo;m <span className="italic font-bold">Joseph</span>!
        </motion.h1>
        <motion.p
          className="mt-2 text-sm md:text-lg text-muted-foreground font-sans"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
        >
          Product Design
        </motion.p>

        {/* Portrait + giant surname display type */}
        <div className="relative mt-6 flex w-full items-center justify-center md:mt-8">
          <div
            ref={typeRef}
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              className="pointer-events-none flex whitespace-nowrap font-sans font-black uppercase leading-none tracking-tighter text-foreground select-none"
              style={{ fontSize: "clamp(5rem, 19vw, 17rem)" }}
              animate={typeInView ? { y: [0, -7, 0] } : { y: 0 }}
              transition={typeInView ? { duration: 7, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
            >
              {SURNAME.split("").map((letter, i) => (
                <motion.span
                  key={i}
                  className="pointer-events-auto inline-block"
                  custom={i}
                  variants={letterVariants}
                  initial="hidden"
                  animate={typeInView ? "visible" : "hidden"}
                  whileHover={{ y: "-12%", transition: { type: "spring", stiffness: 350, damping: 12 } }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Portrait card — subtle cursor tilt */}
          <motion.div
            className="relative z-10"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            style={{ perspective: 900 }}
          >
            <motion.div
              className="w-52 rounded-[2rem] bg-hero-card p-2 shadow-xl sm:w-64 md:w-80 lg:w-[22rem]"
              style={{ rotateX: cardRotateX, rotateY: cardRotateY, transformStyle: "preserve-3d" }}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
            >
              <img
                src={josephPortrait}
                alt="Joseph Sanyaolu"
                className="aspect-square w-full rounded-[1.6rem] object-cover object-[center_30%]"
              />
            </motion.div>
          </motion.div>
        </div>

        <motion.p
          className="mt-8 max-w-2xl text-sm md:text-base font-sans font-normal leading-relaxed text-foreground/75 md:mt-10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
        >
          40+ shipped product experiences across fintech, SaaS, and eCommerce
        </motion.p>

        <motion.div
          className="mt-6 flex flex-col items-center gap-4 sm:flex-row md:mt-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4, ease: "easeOut" }}
        >
          <Button asChild size="lg" className="gap-2 rounded-full px-8">
            <Link to="/contact">Let&rsquo;s Work Together!</Link>
          </Button>
          <Button variant="outline" size="lg" className="gap-2 rounded-full" asChild>
            <a
              href="https://drive.google.com/file/d/1u1tYB5bIEmaPaUkxmmzUDokEKfzzdZs1/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={16} />
              Download Resume
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
