import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { Badge } from "@/components/ui/badge";
import { getFeaturedProjects } from "@/data/projects";

const FeaturedWorkSection = () => {
  const featured = getFeaturedProjects();

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <SectionLabel>Featured Work</SectionLabel>
      <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-3 mb-12">
        Selected Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featured.map((project) => (
          <Link
            key={project.slug}
            to={`/work/${project.slug}`}
            className="group block"
          >
            <div className="rounded-lg border border-border bg-card overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-[hsl(220,80%,55%)]/30">
              <div className="aspect-[4/3] bg-muted flex items-center justify-center">
                <span className="text-3xl font-serif text-muted-foreground group-hover:text-[hsl(220,80%,55%)] transition-colors">
                  {project.title.charAt(0)}
                </span>
              </div>
              <div className="p-6">
                <Badge variant="secondary" className="mb-3 font-sans text-xs">
                  {project.category}
                </Badge>
                <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2 group-hover:text-[hsl(220,80%,55%)] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-4">
                  {project.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-[hsl(220,80%,55%)] group-hover:gap-2 transition-all font-sans">
                  View Case Study <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-[hsl(220,80%,55%)] hover:gap-3 transition-all font-sans"
        >
          View All Projects <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
};

export default FeaturedWorkSection;
