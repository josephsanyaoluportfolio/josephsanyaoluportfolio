import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { Badge } from "@/components/ui/badge";
import { getFeaturedProjects } from "@/data/projects";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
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

      {/* Editorial exhibition layout: leading project large, the rest in an asymmetric rhythm */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {featured.map((project, i) => {
          const isLead = i === 0;
          const isWide = i === 1 || i === 3;
          return (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className={cn(
                isLead && "md:col-span-2 lg:col-span-2",
                isWide && "lg:col-span-2"
              )}
            >
              <Link
                to={`/work/${project.slug}`}
                className="group block h-full"
                aria-label={`Open ${project.title} case study`}
              >
                <div
                  className={cn(
                    "flex h-full flex-col rounded-xl border border-border bg-card overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-accent/40 hover:-translate-y-1",
                    isLead ? "md:flex-row" : ""
                  )}
                >
                  <div
                    className={cn(
                      "relative bg-muted overflow-hidden",
                      isLead
                        ? "aspect-[4/3] md:aspect-auto md:w-[55%]"
                        : "aspect-[4/3]"
                    )}
                  >
                    {projectCovers[project.slug] ? (
                      <img
                        src={projectCovers[project.slug]}
                        alt={project.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <span className="text-3xl font-serif text-muted-foreground group-hover:text-accent transition-colors">
                        {project.title.charAt(0)}
                      </span>
                    )}
                    <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 font-serif text-xs font-semibold text-foreground backdrop-blur-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className={cn("flex flex-1 flex-col p-6", isLead && "md:justify-center md:p-8")}>
                    <Badge variant="secondary" className="mb-3 self-start font-sans text-xs rounded-full">
                      {project.slug === "vibed-eu" ? "Socio-Tech" : project.category}
                    </Badge>
                    <h3 className={cn(
                      "font-serif font-semibold text-card-foreground mb-2 transition-colors group-hover:text-accent",
                      isLead ? "text-2xl md:text-3xl" : "text-xl"
                    )}>
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-accent group-hover:gap-2 transition-all font-sans">
                      View Case Study <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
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
