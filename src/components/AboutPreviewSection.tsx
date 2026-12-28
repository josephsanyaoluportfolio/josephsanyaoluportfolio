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
    <section className="max-w-6xl mx-auto px-6 py-14 border-t border-border">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <SectionLabel>About Me</SectionLabel>

        <p className="font-sans text-lg md:text-xl font-semibold text-foreground mt-6 mb-4 leading-relaxed max-w-3xl">
          Designing products since 2020, with a graphic design background from 2013 and an engineering mindset, I think{" "}
          <span className="text-highlight">beyond design</span>, understanding the business side of products, identifying gaps, uncovering opportunities, and crafting{" "}
          <span className="thin-underline">thoughtful digital experiences</span> that drive meaningful outcomes for both users and businesses.
        </p>
        <p className="font-sans text-lg md:text-xl font-semibold text-foreground mb-4 leading-relaxed max-w-3xl">
          Backed by a proven track record of meaningful product impact.
        </p>

        <p className="font-sans text-base italic text-muted-foreground mb-8 leading-relaxed max-w-3xl">
          "I believe great design sits at the intersection of empathy, strategy, and craft."
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="font-sans text-xs px-3 py-1 rounded-full">
              {skill}
            </Badge>
          ))}
        </div>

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
