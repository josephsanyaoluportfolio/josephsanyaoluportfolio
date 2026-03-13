import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowDown, Download } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-32">
      <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
        <div className="flex-1 text-center md:text-left">
          <h1 className="font-serif text-5xl md:text-7xl font-semibold text-foreground leading-[1.1] tracking-tight">
            Joseph<br />Sanyaolu
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-md mx-auto md:mx-0 font-sans leading-relaxed">
            Product designer crafting meaningful, user-centered digital experiences that solve real problems and drive business impact.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="gap-2">
              <Link to="/work">
                <ArrowDown size={16} />
                View Selected Work
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="gap-2" asChild>
              <a href="/resume.pdf" download>
                <Download size={16} />
                Download Resume
              </a>
            </Button>
          </div>
        </div>

        <div className="flex-shrink-0">
          <div className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-muted border-2 border-border flex items-center justify-center overflow-hidden">
            <span className="text-4xl font-serif text-muted-foreground">JS</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
