import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProjectBySlug, getAllProjects } from "@/data/projects";

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug || "");
  const allProjects = getAllProjects();

  if (!project) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="font-serif text-3xl text-foreground mb-4">Project Not Found</h1>
        <Button asChild variant="outline">
          <Link to="/work">Back to Work</Link>
        </Button>
      </main>
    );
  }

  const currentIndex = allProjects.findIndex(p => p.slug === project.slug);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];
  const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];

  return (
    <main className="max-w-4xl mx-auto px-6 py-16 md:py-24">
      {/* Back link */}
      <Link to="/work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors font-sans mb-12">
        <ArrowLeft size={14} /> Back to Work
      </Link>

      {/* Header */}
      <div className="mb-16">
        <Badge variant="secondary" className="mb-4 font-sans text-xs">{project.category}</Badge>
        <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4">{project.title}</h1>
        <p className="text-lg text-muted-foreground font-sans leading-relaxed max-w-2xl">{project.description}</p>
      </div>

      {/* Hero image placeholder */}
      <div className="aspect-video bg-muted rounded-lg mb-20 flex items-center justify-center border border-border">
        <span className="text-5xl font-serif text-muted-foreground">{project.title.charAt(0)}</span>
      </div>

      {/* Content Sections */}
      <div className="space-y-16">
        <Section title="Overview">
          <p className="text-muted-foreground font-sans leading-relaxed">{project.overview}</p>
        </Section>

        <Section title="Problem & Goal">
          <p className="text-muted-foreground font-sans leading-relaxed">{project.problemGoal}</p>
        </Section>

        <Section title="Role">
          <p className="text-muted-foreground font-sans leading-relaxed">{project.role}</p>
        </Section>

        <Section title="Research Insights">
          <ul className="space-y-3">
            {project.researchInsights.map((insight, i) => (
              <li key={i} className="flex gap-3 text-muted-foreground font-sans leading-relaxed">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                {insight}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Design Exploration">
          <p className="text-muted-foreground font-sans leading-relaxed mb-6">{project.designExploration}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {["Flows", "Wireframes", "Iterations"].map((label) => (
              <div key={label} className="aspect-[4/3] bg-muted rounded-lg border border-border flex items-center justify-center">
                <span className="text-sm text-muted-foreground font-sans">{label}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Final Solution">
          <p className="text-muted-foreground font-sans leading-relaxed">{project.finalSolution}</p>
          <div className="mt-6 aspect-video bg-muted rounded-lg border border-border flex items-center justify-center">
            <span className="text-sm text-muted-foreground font-sans">Final Design</span>
          </div>
        </Section>

        <Section title="Key Decisions">
          <ul className="space-y-3">
            {project.keyDecisions.map((decision, i) => (
              <li key={i} className="flex gap-3 text-muted-foreground font-sans leading-relaxed">
                <span className="flex-shrink-0 text-foreground font-semibold">→</span>
                {decision}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Outcome & Reflection">
          <p className="text-muted-foreground font-sans leading-relaxed">{project.outcomeReflection}</p>
        </Section>
      </div>

      {/* Navigation between projects */}
      <div className="mt-24 pt-12 border-t border-border flex flex-col sm:flex-row justify-between gap-6">
        <Link to={`/work/${prevProject.slug}`} className="group flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <div>
            <span className="text-xs uppercase tracking-wider font-sans">Previous</span>
            <p className="font-serif text-lg text-foreground">{prevProject.title}</p>
          </div>
        </Link>
        <Link to={`/work/${nextProject.slug}`} className="group flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors text-right sm:ml-auto">
          <div>
            <span className="text-xs uppercase tracking-wider font-sans">Next</span>
            <p className="font-serif text-lg text-foreground">{nextProject.title}</p>
          </div>
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </main>
  );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section>
    <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-6">{title}</h2>
    {children}
  </section>
);

export default ProjectDetail;
