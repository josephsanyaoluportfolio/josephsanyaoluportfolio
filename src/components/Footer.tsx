import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import LagosClock from "@/components/LagosClock";
import ResumeButton from "@/components/ResumeButton";

const link = "group inline-flex w-fit items-center gap-1 font-sans text-sm text-muted-foreground transition-colors hover:text-foreground";
const Arrow = () => <ArrowUpRight size={13} className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />;

const Footer = () => (
  <footer className="w-full overflow-hidden border-t border-border bg-background">
    <div className="mx-auto grid max-w-6xl gap-10 px-6 pt-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
      <div className="sm:col-span-2 lg:col-span-1"><LagosClock /></div>
      <nav aria-label="Footer navigation" className="flex flex-col gap-3">
        <Link to="/work" className={link}>Work <Arrow /></Link>
        <Link to="/about" className={link}>About <Arrow /></Link>
        <Link to="/graphic-design" className={link}>Graphic Design <Arrow /></Link>
        <Link to="/contact" className={link}>Contact <Arrow /></Link>
      </nav>
      <div className="flex flex-col gap-3">
        <a href="mailto:josephsanyaolu22@gmail.com" className={link}>Email <Arrow /></a>
        <a href="https://www.linkedin.com/in/josephsanyaolu22" target="_blank" rel="noopener noreferrer" className={link}>LinkedIn <Arrow /></a>
        <a href="https://www.behance.net/Josephsanyaolu_" target="_blank" rel="noopener noreferrer" className={link}>Behance <Arrow /></a>
        <ResumeButton trigger={<button type="button" className={link}>Resume <Arrow /></button>} />
      </div>
    </div>
    <p className="mx-auto mt-10 max-w-6xl px-6 font-sans text-xs text-muted-foreground">Joseph Sanyaolu · Senior Product / UX Designer</p>
    <div aria-hidden="true" className="mt-4 flex select-none justify-center overflow-hidden leading-none">
      {"Joseph".split("").map((letter, i) => (
        <motion.span
          key={i}
          initial={{ y: "65%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: "-6%", color: "hsl(var(--accent-warm))" }}
          className="inline-block pb-[0.18em] font-serif text-[30vw] font-bold leading-[0.85] tracking-tighter text-foreground"
        >
          {letter}
        </motion.span>
      ))}
    </div>
  </footer>
);

export default Footer;
