import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { Badge } from "@/components/ui/badge";
import { additionalWork } from "@/data/projects";
import { motion } from "framer-motion";

const MoreWorkSection = () => {
  const homeWork = additionalWork.slice(0, 2);

  return (
    <section className="bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <SectionLabel>Additional Work</SectionLabel>
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-3 mb-12">
          More Product Work
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {homeWork.map((work, i) => (
            <motion.div
              key={work.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-lg border border-border bg-background p-6 transition-all duration-300 hover:shadow-lg hover:border-accent/30"
            >
              <Badge variant="secondary" className="mb-3 font-sans text-xs rounded-full">
                {work.category}
              </Badge>
              <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2">
                {work.title}
              </h3>
              <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-3">
                {work.description}
              </p>
              <p className="text-xs text-muted-foreground font-sans mb-4">Available for download on iOS & Android</p>
              {work.liveUrl && (
                <a
                  href={work.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-accent hover:gap-2 transition-all font-sans"
                >
                  View Live <ExternalLink size={14} />
                </a>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent hover:gap-3 transition-all font-sans"
          >
            See More Work <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MoreWorkSection;
