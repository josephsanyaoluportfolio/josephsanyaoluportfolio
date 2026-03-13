import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const skills = [
  "Product Strategy",
  "User Research",
  "Interaction Design",
  "Design Systems",
  "Prototyping",
  "Usability Testing",
  "Visual Design",
  "Information Architecture",
];

const AboutPreviewSection = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 border-t border-border">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <SectionLabel>About Me</SectionLabel>

        <blockquote className="font-serif text-2xl md:text-4xl font-medium text-foreground mt-6 mb-8 leading-snug max-w-3xl italic">
          "I believe great design sits at the intersection of empathy, strategy, and craft."
        </blockquote>

        <div className="flex flex-wrap gap-2 mb-8">
          {skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="font-sans text-xs px-3 py-1 rounded-full">
              {skill}
            </Badge>
          ))}
        </div>

        <p className="text-muted-foreground font-sans leading-relaxed max-w-2xl mb-8">
          I'm a product designer with a passion for solving complex problems through thoughtful, user-centered design. I've worked across fintech, e-commerce, edtech, and social impact — always focusing on outcomes over outputs.
        </p>

        <Link
          to="/about"
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent hover:gap-3 transition-all font-sans"
        >
          Learn More About Me <ArrowRight size={14} />
        </Link>
      </motion.div>
    </section>
  );
};

export default AboutPreviewSection;
