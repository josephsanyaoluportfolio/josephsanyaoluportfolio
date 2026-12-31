import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SeaScene from "@/components/SeaScene";
import LagosClock from "@/components/LagosClock";
import ResumeButton from "@/components/ResumeButton";
import { MAILTO, onEmailClick } from "@/lib/email";

const link = "group inline-flex w-fit items-center gap-1 font-sans text-sm text-muted-foreground transition-colors hover:text-foreground";
const Arrow = () => <ArrowUpRight size={13} className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />;

const Footer = () => (
  <footer className="relative z-[15] mt-14 w-full">
    <SeaScene />
    <div className="relative mx-auto grid max-w-6xl gap-10 px-6 pt-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
      <div className="sm:col-span-2 lg:col-span-1"><LagosClock /></div>
      <nav aria-label="Footer navigation" className="flex flex-col gap-3">
        <Link to="/work" className={link}>Work <Arrow /></Link>
        <Link to="/about" className={link}>About <Arrow /></Link>
        <Link to="/graphic-design" className={link}>Graphic Design <Arrow /></Link>
        <Link to="/contact" className={link}>Contact <Arrow /></Link>
      </nav>
      <div className="flex flex-col gap-3">
        <a href={MAILTO} onClick={onEmailClick} className={link}>Email <Arrow /></a>
        <a href="https://www.linkedin.com/in/josephsanyaolu22" target="_blank" rel="noopener noreferrer" className={link}>LinkedIn <Arrow /></a>
        <a href="https://www.behance.net/Josephsanyaolu_" target="_blank" rel="noopener noreferrer" className={link}>Behance <Arrow /></a>
        <ResumeButton trigger={<button type="button" className={link}>Resume <Arrow /></button>} />
      </div>
    </div>
    <p className="relative mx-auto mt-10 max-w-6xl px-6 font-sans text-xs text-muted-foreground">Joseph Sanyaolu · Senior Product / UX Designer</p>
    {/* open water for the name and the canoe */}
    <div aria-hidden="true" data-open-water className="h-[clamp(13rem,42vw,46rem)] lg:h-[clamp(14rem,calc(100svh-19rem),32vw)]" />
  </footer>
);

export default Footer;
