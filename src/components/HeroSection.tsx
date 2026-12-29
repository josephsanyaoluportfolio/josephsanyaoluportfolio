import "@/styles/hero.css";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, AudioLines, Download, PenTool, Search, Sparkle, Zap } from "lucide-react";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import ResumeButton from "./ResumeButton";
import { cn } from "@/lib/utils";
import { OUTLINE } from "@/data/outline";
import cutout from "@/assets/joseph-cutout.webp";
import coverDijos from "@/assets/cover-dijos.png";
import coverVibed from "@/assets/cover-vibed.png";
import coverShooty from "@/assets/cover-shooty.png";
import ifeoluwa from "@/assets/voices/tolatrend.jpg";
import kalil from "@/assets/voices/kalil.jpg";

const PHRASES = ["Clear product direction.", "Working prototypes.", "Products that ship.", "Intuitive interfaces."];
const FACES = [kalil, ifeoluwa, "/voices/voice-ifeoluwa.jpg", "/voices/voice-abiodun.jpg"];
const serif = { fontFamily: "'Instrument Serif', 'Playfair Display', serif" };
const card = "border border-white/70 bg-white/75 shadow-[0_18px_40px_-18px_rgba(20,30,50,0.28)] backdrop-blur-md";

type Pointer = { x: MotionValue<number>; y: MotionValue<number> };

/** Floats gently and moves with the mouse; `depth` sets how near it feels. */
const Float = ({ children, className, depth, delay, pointer }: { children: React.ReactNode; className: string; depth: number; delay: number; pointer: Pointer }) => {
  const still = useReducedMotion();
  const x = useTransform(pointer.x, (v) => v * depth);
  const y = useTransform(pointer.y, (v) => v * depth);
  return (
    <motion.div className={cn("absolute", className)} style={{ x, y }} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      <motion.div animate={still ? undefined : { y: [0, -9, 0] }} transition={{ duration: 5 + delay * 2, repeat: Infinity, ease: "easeInOut" }}>
        {children}
      </motion.div>
    </motion.div>
  );
};

const Faces = ({ list, size }: { list: string[]; size: string }) => (
  <span className="flex items-center">
    {list.map((src) => (
      <img key={src} src={src} alt="" className={cn("-mr-2 rounded-full border-2 border-white object-cover grayscale", size)} />
    ))}
    <span className={cn("flex items-center justify-center rounded-full border border-border bg-white text-sm text-foreground", size)}>+</span>
  </span>
);

/** Small glass label that wraps around the portrait and opens the matching work. */
const Orbit = ({ to, icon: Icon, tint, title, note, turn }: { to: string; icon: typeof Search; tint: string; title: string; note: string; turn: number }) => (
  <Link
    to={to}
    className={cn("flex items-center gap-2 rounded-xl px-2.5 py-2 transition-transform duration-300 hover:scale-110 sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3", card)}
    style={{ transform: `perspective(600px) rotateY(${turn}deg) rotate(${turn / -5}deg)` }}
  >
    <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-foreground sm:h-8 sm:w-8", tint)}><Icon size={14} /></span>
    <span className="text-left leading-tight">
      <span className="block font-sans text-xs font-medium text-foreground sm:text-sm">{title}</span>
      <span className="hidden font-sans text-[11px] text-muted-foreground sm:block">{note}</span>
    </span>
  </Link>
);

const Tile = ({ src }: { src: string }) => (
  <img src={src} alt="" className="aspect-[4/3] w-full rounded-xl border border-white/80 object-cover shadow-lg grayscale sm:rounded-2xl" />
);

const SideCard = ({ to, top, title, note, turn }: { to: string; top: React.ReactNode; title: string; note: string; turn: string }) => (
  <Link to={to} className={cn("block h-full rounded-2xl p-4 text-left transition-all duration-500 hover:rotate-0 hover:shadow-2xl xl:p-5", card, turn)}>
    {top}
    <span className="mt-3 block font-sans text-sm font-medium leading-snug text-foreground xl:text-base">{title}</span>
    <span className="mt-1.5 block font-sans text-xs leading-snug text-muted-foreground">{note}</span>
  </Link>
);

const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const [phrase, setPhrase] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setPhrase((p) => (p + 1) % PHRASES.length), 3200);
    return () => window.clearInterval(timer);
  }, []);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const pointer = { x: useSpring(px, { stiffness: 50, damping: 18 }), y: useSpring(py, { stiffness: 50, damping: 18 }) };
  const headX = useTransform(pointer.x, (v) => v * 7);
  const headY = useTransform(pointer.y, (v) => v * 4);

  const workCard = (
    <SideCard to="/work" turn="-rotate-6" top={<span className="flex h-9 w-9 items-center justify-center rounded-full bg-muted"><AudioLines size={17} /></span>} title="Turn ideas into products." note="Research, design and ship." />
  );
  const voicesCard = (
    <SideCard to="/about" turn="rotate-6" top={<Faces list={FACES.slice(0, 3)} size="h-9 w-9" />} title="Voices of Trust." note="Hear from people I have worked with." />
  );
  const proof = (
    <div>
      <span className="mb-2 block h-px w-6 bg-foreground/30" />
      <p className="font-sans text-xs text-muted-foreground sm:text-sm">Yelen, a live product:<br />9,000+ registered sellers.</p>
      <div className="mt-3"><Faces list={FACES} size="h-7 w-7 sm:h-8 sm:w-8" /></div>
    </div>
  );
  const note = (
    <div className="text-right lg:text-left">
      <Sparkle size={18} className="ml-auto fill-foreground text-foreground lg:ml-3" />
      <p className="mt-2 font-sans text-xs text-muted-foreground sm:text-sm">Product design since 2020.<br />Lagos, working worldwide.</p>
    </div>
  );

  return (
    <section
      ref={ref}
      className="relative mx-auto max-w-[96rem] overflow-hidden px-4 pt-8 sm:px-6 md:pt-12"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        px.set(((e.clientX - r.left) / r.width) * 2 - 1);
        py.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => { px.set(0); py.set(0); }}
    >
      {/* Rotating seal */}
      <motion.svg aria-hidden="true" viewBox="0 0 120 120" className="absolute right-2 top-1 hidden h-16 w-16 text-foreground sm:right-8 sm:block sm:top-8 sm:h-24 sm:w-24 xl:right-24 xl:h-28 xl:w-28" animate={still ? undefined : { rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }}>
        <path id="seal" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" fill="none" />
        <text fontSize="10" letterSpacing="2.4" fill="currentColor" className="font-sans"><textPath href="#seal" textLength="284">AVAILABLE WORLDWIDE • OPEN TO WORK •</textPath></text>
        <path d="M60 44 L63 57 L76 60 L63 63 L60 76 L57 63 L44 60 L57 57 Z" fill="currentColor" />
      </motion.svg>

      {/* Headline */}
      <div className="relative z-20 flex flex-col items-center pt-2 text-center sm:pt-4">
        <motion.h1 style={serif} className="text-[clamp(2.75rem,10vw,7rem)] font-normal leading-[0.95] tracking-tight text-foreground" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="block">Hi, I&rsquo;m Joseph.</span>
          <span className="relative block h-[1.15em] w-[92vw] max-w-5xl">
            <AnimatePresence initial={false}>
              <motion.span key={phrase} className="absolute inset-x-0 whitespace-nowrap text-[0.78em] italic sm:text-[0.92em]" initial={{ opacity: 0, y: 22, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -22, filter: "blur(6px)" }} transition={{ duration: 0.6 }}>
                {PHRASES[phrase]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.h1>
        <motion.p className="mt-3 max-w-xl text-balance font-sans text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          I help founders, CEOs and brands build impactful digital products, improve experiences, automate workflows and grow through design, AI and technology.
        </motion.p>
        <motion.div className="mt-6 flex flex-wrap items-center justify-center gap-3" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Link to="/contact" className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-sans text-sm font-medium text-primary-foreground shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl">
            Let&rsquo;s Work Together <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <ResumeButton trigger={
            <button type="button" className="group inline-flex h-12 items-center gap-2 rounded-full border border-border bg-white px-5 font-sans text-sm font-medium text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground"><Download size={12} /></span>
              Download Resume
            </button>
          } />
        </motion.div>
      </div>

      {/* Stage: portrait with cards wrapped around it */}
      <div className="relative mt-4 lg:-mt-2">
        {/* Desktop side cards, joined to the portrait by hairlines */}
        <svg aria-hidden="true" viewBox="0 0 1000 500" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full text-foreground/20 lg:block">
          {["M135 150 C 150 290, 250 330, 345 320", "M865 190 C 850 320, 760 340, 665 330"].map((d) => (
            <path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" className="hero-thread" />
          ))}
        </svg>
        <Float pointer={pointer} depth={16} delay={0.5} className="left-[3%] top-[2%] z-20 hidden w-44 lg:block xl:left-[7%] xl:w-52">{workCard}</Float>
        <Float pointer={pointer} depth={20} delay={0.65} className="right-[3%] top-[12%] z-20 hidden w-44 lg:block xl:right-[7%] xl:w-52">{voicesCard}</Float>
        <div className="absolute bottom-16 left-[3%] z-20 hidden lg:block xl:left-[6%]">{proof}</div>
        <div className="absolute bottom-16 right-[3%] z-20 hidden lg:block xl:right-[6%]">{note}</div>

        <div className="relative mx-auto aspect-[1080/1100] w-full max-w-[40rem] lg:max-w-[38rem] 2xl:max-w-[44rem]">
          {/* Work tiles behind the head */}
          <Float pointer={pointer} depth={-10} delay={0.6} className="left-[1%] top-[40%] w-[24%]"><div style={{ transform: "perspective(500px) rotateY(34deg)" }}><Tile src={coverVibed} /></div></Float>
          <Float pointer={pointer} depth={-14} delay={0.75} className="right-[9%] top-[12%] w-[22%]"><div style={{ transform: "perspective(500px) rotateY(-32deg)" }}><Tile src={coverDijos} /></div></Float>
          <Float pointer={pointer} depth={-8} delay={0.9} className="right-[3%] top-[62%] w-[26%]"><div style={{ transform: "perspective(500px) rotateY(-36deg)" }}><Tile src={coverShooty} /></div></Float>

          <motion.div className="absolute inset-0 z-10" style={{ x: headX, y: headY }} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.25 }}>
            {/* shifted right so the face sits under the headline */}
            <div className="absolute inset-0 translate-x-[8%]">
              <svg aria-hidden="true" viewBox="0 0 1080 1100" className="absolute inset-0 h-full w-full overflow-visible [mask-image:linear-gradient(to_bottom,#000_80%,transparent_97%)]">
                <path d={OUTLINE} fill="none" stroke="hsl(215 25% 35% / 0.22)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <path d={OUTLINE} pathLength={1000} fill="none" stroke="hsl(207 75% 48% / 0.75)" strokeWidth="2.6" strokeLinecap="round" className="hero-trace" />
              </svg>
              <img src={cutout} alt="Joseph Sanyaolu" className="relative h-full w-full select-none object-contain [mask-image:linear-gradient(to_right,transparent,#000_14%)]" draggable={false} />
            </div>
          </motion.div>

          <Float pointer={pointer} depth={22} delay={0.8} className="left-[2%] top-[14%] z-20"><Orbit to="/work" icon={Search} tint="bg-[#dff27a]" title="Research" note="Understand real user needs." turn={24} /></Float>
          <Float pointer={pointer} depth={28} delay={1} className="left-[4%] top-[70%] z-20"><Orbit to="/work" icon={PenTool} tint="bg-[#cbbcf6]" title="Design" note="Prototype and test ideas." turn={14} /></Float>
          <Float pointer={pointer} depth={24} delay={1.15} className="right-[0%] top-[42%] z-20"><Orbit to="/about" icon={Zap} tint="bg-[#ffc59b]" title="Automate" note="AI workflows that save time." turn={-24} /></Float>
        </div>
      </div>

      {/* Phones and tablets: the side details sit under the portrait */}
      <div className="relative z-20 -mt-2 pb-10 lg:hidden">
        <div className="mx-auto grid max-w-xl grid-cols-2 gap-3 sm:gap-6">{workCard}{voicesCard}</div>
        <div className="mx-auto mt-8 flex max-w-xl items-end justify-between gap-4">{proof}{note}</div>
      </div>
    </section>
  );
};

export default HeroSection;
