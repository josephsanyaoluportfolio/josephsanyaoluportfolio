import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import SectionLabel from "@/components/SectionLabel";
import { getAllProjects, additionalWork } from "@/data/projects";

const Work = () => {
  const allProjects = getAllProjects();

  return (
    <main className="max-w-6xl mx-auto px-6 py-20">
      <SectionLabel>Work</SectionLabel>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mt-3 mb-4">
        Selected Projects
      </h1>
      <p className="text-muted-foreground font-sans mb-16 max-w-xl">
        A collection of product design work spanning fintech, e-commerce, edtech, and social impact.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {allProjects.map((project) => (
          <Link key={project.slug} to={`/work/${project.slug}`} className="group block">
            <div className="rounded-lg border border-border bg-card overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-[hsl(220,80%,55%)]/30 h-full">
              <div className="aspect-[4/3] bg-muted flex items-center justify-center">
                <span className="text-3xl font-serif text-muted-foreground group-hover:text-[hsl(220,80%,55%)] transition-colors">{project.title.charAt(0)}</span>
              </div>
              <div className="p-6">
                <Badge variant="secondary" className="mb-3 font-sans text-xs rounded-full">{project.category}</Badge>
                <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2 group-hover:text-[hsl(220,80%,55%)] transition-colors">{project.title}</h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-4">{project.description}</p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-[hsl(220,80%,55%)] group-hover:gap-2 transition-all font-sans">
                  View Case Study <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {additionalWork.length > 0 && (
        <>
          <SectionLabel>Additional Work</SectionLabel>
          <h2 className="font-serif text-3xl font-semibold text-foreground mt-3 mb-8">Other Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {additionalWork.map((work) => (
              <div key={work.slug} className="rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:border-[hsl(220,80%,55%)]/30">
                <Badge variant="secondary" className="mb-3 font-sans text-xs rounded-full">{work.category}</Badge>
                <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2">{work.title}</h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-4">{work.description}</p>
                {work.liveUrl && (
                  <a href={work.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-[hsl(220,80%,55%)] hover:gap-2 transition-all font-sans">
                    View Live <ExternalLink size={14} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
};

export default Work;
