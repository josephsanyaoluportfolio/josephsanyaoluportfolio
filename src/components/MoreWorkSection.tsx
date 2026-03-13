import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { Badge } from "@/components/ui/badge";
import { additionalWork, projects } from "@/data/projects";

const MoreWorkSection = () => {
  const nonFeatured = projects.filter(p => !p.featured);

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <SectionLabel>Additional Work</SectionLabel>
      <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-3 mb-12">
        More Product Work
      </h2>

      {/* Non-featured case study projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {nonFeatured.map((project) => (
          <Link
            key={project.slug}
            to={`/work/${project.slug}`}
            className="group block"
          >
            <div className="rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-lg h-full">
              <Badge variant="secondary" className="mb-3 font-sans text-xs">
                {project.category}
              </Badge>
              <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-4">
                {project.description}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:gap-2 transition-all font-sans">
                View Case Study <ArrowRight size={14} />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Additional work with View Live links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {additionalWork.map((work) => (
          <div
            key={work.slug}
            className="rounded-lg border border-border bg-card p-6"
          >
            <Badge variant="secondary" className="mb-3 font-sans text-xs">
              {work.category}
            </Badge>
            <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2">
              {work.title}
            </h3>
            <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-4">
              {work.description}
            </p>
            {work.liveUrl && (
              <a
                href={work.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:gap-2 transition-all font-sans"
              >
                View Live <ExternalLink size={14} />
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:gap-3 transition-all font-sans"
        >
          See More Work <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
};

export default MoreWorkSection;
