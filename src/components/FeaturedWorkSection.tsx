import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { Badge } from "@/components/ui/badge";
import { getFeaturedProjects } from "@/data/projects";
import { motion } from "framer-motion";
import coverPaytal from "@/assets/cover-paytal.png";
import coverVibed from "@/assets/cover-vibed.png";
import coverShooty from "@/assets/cover-shooty.png";
import coverDijos from "@/assets/cover-dijos.png";
import coverEmozioni from "@/assets/cover-emozioni.png";

const projectCovers: Record<string, string> = {
  "paytal-fintech": coverPaytal,
  "vibed-eu": coverVibed,
  "shooty-referral": coverShooty,
  "dijos-ordering": coverDijos,
  "emozioni-edu": coverEmozioni,
};

const FeaturedWorkSection = () => {
  const featured = getFeaturedProjects();

  return (
    <section className="max-w-6xl mx-auto px-6 py-14 border-t border-border">
      <SectionLabel>Featured Work</SectionLabel>
      <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-3 mb-12">
        Selected Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featured.map((project, i) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <Link to={`/work/${project.slug}`} className="group block h-full">
              <div className="rounded-lg border border-border bg-card overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-accent/30 h-full">
                <div className="aspect-[4/3] bg-muted flex items-center justify-center overflow-hidden">
                  {projectCovers[project.slug] ? (
                    <img
                      src={projectCovers[project.slug]}
                      alt={project.title}
                      className="w-full h-full object-cover animate-banner-pan group-hover:[animation-play-state:paused]"
                    />
                  ) : (
                    <span className="text-3xl font-serif text-muted-foreground group-hover:text-accent transition-colors">
                      {project.title.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <Badge variant="secondary" className="mb-3 font-sans text-xs rounded-full">
                    {project.slug === "vibed-eu" ? "Socio-Tech" : project.category}
                  </Badge>
                  <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-accent group-hover:gap-2 transition-all font-sans">
                    View Case Study <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent hover:gap-3 transition-all font-sans"
        >
          View More Projects <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
};

export default FeaturedWorkSection;
