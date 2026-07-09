import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";
import josephPortrait from "@/assets/joseph-portrait.png";
import { HeroDoodles } from "./Doodles";

const HeroSection = () => {
  return (
    <section className="relative max-w-6xl mx-auto px-6 py-14 md:py-24">
      <HeroDoodles />
      <div className="flex flex-col-reverse md:flex-row items-start gap-10 md:gap-14">
        <motion.div
          className="flex-1 text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
           <h1 className="font-serif text-[2rem] sm:text-5xl md:text-7xl font-semibold text-foreground leading-[1.1] tracking-tight whitespace-nowrap md:whitespace-normal">
            Joseph Sanyaolu
          </h1>
          <p className="mt-5 md:mt-6 text-sm md:text-lg text-muted-foreground max-w-md lg:max-w-xl mx-auto md:mx-0 font-sans leading-relaxed">
            Product Designer creating thoughtful digital experiences that solve real user problems and deliver measurable business value 💼
          </p>
          <div className="mt-4 flex items-center gap-1.5 md:gap-2 text-xs md:text-sm font-medium font-sans whitespace-nowrap">
            <span className="rounded-full bg-accent/10 text-accent px-2.5 py-1 md:px-3">UI/UX Design</span>
            <span className="rounded-full bg-accent/10 text-accent px-2.5 py-1 md:px-3">Product Strategy</span>
            <span className="rounded-full bg-accent/10 text-accent px-2.5 py-1 md:px-3">User Research</span>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-start">
            <Button asChild size="lg" className="gap-2">
              <Link to="/work">
                View Selected Work
                <ArrowRight size={16} />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="gap-2" asChild>
              <a href="https://drive.google.com/file/d/1u1tYB5bIEmaPaUkxmmzUDokEKfzzdZs1/view?usp=drivesdk" target="_blank" rel="noopener noreferrer">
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
          <div className="relative">
            <div
              className="absolute -inset-3 rounded-full blur-2xl opacity-70"
              style={{ background: "linear-gradient(135deg, hsl(214 55% 24%), hsl(209 61% 50%))" }}
              aria-hidden="true"
            />
            <div
              className="relative w-[14rem] h-[14rem] lg:w-[17.5rem] lg:h-[17.5rem] rounded-full flex items-center justify-center overflow-hidden border-2 border-accent/30"
              style={{ background: "linear-gradient(135deg, hsl(214 55% 24%), hsl(209 61% 50%))" }}
            >
              <img src={josephPortrait} alt="Joseph Sanyaolu" className="w-full h-full object-cover object-[center_30%] scale-[1.15]" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.p
        className="mt-10 md:mt-14 max-w-3xl text-sm md:text-base font-sans font-normal leading-relaxed text-foreground/75"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        40+ shipped product experiences across fintech, SaaS, and eCommerce
      </motion.p>
    </section>
  );
};

export default HeroSection;
