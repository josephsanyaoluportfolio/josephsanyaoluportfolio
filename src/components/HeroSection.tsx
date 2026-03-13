import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-32">
      <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
        <motion.div
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="font-serif text-5xl md:text-7xl font-semibold text-foreground leading-[1.1] tracking-tight">
            Joseph Sanyaolu
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-md mx-auto md:mx-0 font-sans leading-relaxed">
            Product designer crafting meaningful, user-centered digital experiences that solve real problems and drive business impact.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="gap-2">
              <Link to="/work">
                View Selected Work
                <ArrowRight size={16} />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="gap-2" asChild>
              <a href="/resume.pdf" download>
                <Download size={16} />
                Download Resume
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <div className="w-72 h-72 md:w-80 md:h-80 rounded-full bg-muted border-2 border-border flex items-center justify-center overflow-hidden">
            <span className="text-6xl font-serif text-muted-foreground">JS</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
