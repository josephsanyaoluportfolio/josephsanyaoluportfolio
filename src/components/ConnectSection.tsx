import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ConnectDoodle } from "./Doodles";

const ConnectSection = () => {
  return (
    <section className="relative bg-card border-t border-border">
      <ConnectDoodle />
      <div className="max-w-6xl mx-auto px-6 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground font-sans">
            Let's Connect
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground mt-4 mb-4">
            Have a project in mind?
          </h2>
          <p className="text-muted-foreground font-sans mb-10 max-w-md mx-auto">
            I'm always open to discussing product design work or collaboration opportunities.
          </p>
          <Button asChild size="lg" className="gap-2">
            <Link to="/contact">
              Get in Touch <ArrowRight size={16} />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ConnectSection;
