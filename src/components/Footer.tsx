import DesignExpressFooter from "@/components/DesignExpressFooter";
import { Link } from "react-router-dom";
import josephPortrait from "@/assets/joseph-portrait.jpg";

const Footer = () => {
  return (
    <footer className="w-full overflow-hidden border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-6 md:py-7">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <img
              src={josephPortrait}
              alt="Joseph Sanyaolu"
              width={56}
              height={56}
              loading="lazy"
              className="h-12 w-12 rounded-full object-cover object-[center_30%]"
            />
            <div>
              <p className="font-serif text-base font-semibold text-foreground">Joseph Sanyaolu</p>
              <p className="font-sans text-xs text-muted-foreground">Product Designer</p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/about" className="text-sm text-muted-foreground transition-colors hover:text-accent">About</Link>
            <Link to="/work" className="text-sm text-muted-foreground transition-colors hover:text-accent">Work</Link>
            <a href="mailto:josephsanyaolu22@gmail.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground transition-colors hover:text-accent">Contact</a>
          </nav>

          <div className="flex items-center gap-5">
            <a href="https://www.linkedin.com/in/josephsanyaolu22" target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground transition-colors hover:text-accent">LinkedIn</a>
            <a href="https://www.behance.net/Josephsanyaolu_" target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground transition-colors hover:text-accent">Behance</a>
          </div>
        </div>
      </div>
      <DesignExpressFooter />
    </footer>
  );
};

export default Footer;
