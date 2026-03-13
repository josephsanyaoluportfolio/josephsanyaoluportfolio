import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, Target, Zap, Search, Compass, Award, Settings, Trophy, User, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProjectBySlug, getAllProjects } from "@/data/projects";

const sectionIcons: Record<string, React.ReactNode> = {
  overview: <Lightbulb size={20} className="text-[hsl(220,80%,55%)]" />,
  problem: <Target size={20} className="text-[hsl(220,80%,55%)]" />,
  role: <Zap size={20} className="text-[hsl(220,80%,55%)]" />,
  research: <Search size={20} className="text-[hsl(220,80%,55%)]" />,
  exploration: <Compass size={20} className="text-[hsl(220,80%,55%)]" />,
  solution: <Award size={20} className="text-[hsl(220,80%,55%)]" />,
  decisions: <Settings size={20} className="text-[hsl(220,80%,55%)]" />,
  outcome: <Trophy size={20} className="text-[hsl(220,80%,55%)]" />,
};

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
    <main>
      {/* Header section */}
      <div className="max-w-4xl mx-auto px-6 pt-12 md:pt-20">
        <Link to="/work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-[hsl(220,80%,55%)] transition-colors font-sans mb-8">
          <ArrowLeft size={14} /> Back to Work
        </Link>

        <Badge variant="secondary" className="font-sans text-xs mb-4 rounded-full">{project.category}</Badge>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-5 leading-tight">{project.title}</h1>
        <p className="text-lg md:text-xl text-muted-foreground font-sans leading-relaxed max-w-2xl italic">{project.description}</p>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Metadata row */}
        <div className="flex flex-wrap items-center gap-8 mb-4">
          <div className="flex items-center gap-2">
            <User size={16} className="text-muted-foreground" />
            <div>
              <span className="text-xs text-muted-foreground font-sans block">Role</span>
              <span className="text-sm font-medium text-foreground font-sans">{project.role}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-muted-foreground" />
            <div>
              <span className="text-xs text-muted-foreground font-sans block">Timeline</span>
              <span className="text-sm font-medium text-foreground font-sans">{project.timeline}</span>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-3 mb-10">
          {project.tags.map((tag) => (
            <span key={tag} className="text-sm text-muted-foreground font-sans">{tag}</span>
          ))}
        </div>
      </div>

      {/* Full-width hero image */}
      <div className="w-full bg-muted aspect-[21/9] flex items-center justify-center mb-16">
        <span className="text-6xl font-serif text-muted-foreground/40">{project.title.charAt(0)}</span>
      </div>

      {/* Content Sections */}
      <div className="max-w-4xl mx-auto px-6">
        <div className="space-y-0">
          <CaseSection icon={sectionIcons.overview} title="Overview">
            <p className="text-muted-foreground font-sans leading-relaxed text-base">{project.overview}</p>
          </CaseSection>

          <CaseSection icon={sectionIcons.problem} title="Problem & Goal">
            <p className="text-muted-foreground font-sans leading-relaxed text-base">{project.problemGoal}</p>
          </CaseSection>

          <CaseSection icon={sectionIcons.role} title="My Role">
            <p className="text-muted-foreground font-sans leading-relaxed text-base">{project.roleDetail}</p>
          </CaseSection>

          <CaseSection icon={sectionIcons.research} title="Research Insights">
            <ul className="space-y-4">
              {project.researchInsights.map((insight, i) => (
                <li key={i} className="flex gap-3 text-muted-foreground font-sans leading-relaxed">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-[hsl(220,80%,55%)] flex items-center justify-center mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-[hsl(220,80%,55%)]" />
                  </span>
                  {insight}
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseSection icon={sectionIcons.exploration} title="Design Exploration">
            <p className="text-muted-foreground font-sans leading-relaxed text-base mb-8">{project.designExploration}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {["Flows", "Wireframes", "Iterations"].map((label) => (
                <div key={label} className="aspect-[4/3] bg-muted rounded-lg border border-border flex items-center justify-center hover:border-[hsl(220,80%,55%)]/30 transition-colors">
                  <span className="text-sm text-muted-foreground font-sans">{label}</span>
                </div>
              ))}
            </div>
          </CaseSection>

          <CaseSection icon={sectionIcons.solution} title="Final Solution">
            <p className="text-muted-foreground font-sans leading-relaxed text-base">{project.finalSolution}</p>
          </CaseSection>

          <CaseSection icon={sectionIcons.decisions} title="Key Decisions">
            <ul className="space-y-4">
              {project.keyDecisions.map((decision, i) => (
                <li key={i} className="flex gap-3 text-muted-foreground font-sans leading-relaxed">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-[hsl(220,80%,55%)] flex items-center justify-center mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-[hsl(220,80%,55%)]" />
                  </span>
                  {decision}
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseSection icon={sectionIcons.outcome} title="Outcome & Reflection" last>
            <div className="bg-muted/60 rounded-lg p-6 border border-border">
              <p className="text-foreground font-sans leading-relaxed text-base">{project.outcomeReflection}</p>
            </div>
          </CaseSection>
        </div>

        {/* Navigation between projects */}
        <div className="mt-16 pt-10 border-t border-border flex flex-col sm:flex-row justify-between gap-6 pb-20">
          <Link to={`/work/${prevProject.slug}`} className="group flex items-center gap-3 text-muted-foreground hover:text-[hsl(220,80%,55%)] transition-colors">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <div>
              <span className="text-xs uppercase tracking-wider font-sans">Previous</span>
              <p className="font-serif text-lg text-foreground group-hover:text-[hsl(220,80%,55%)] transition-colors">{prevProject.title}</p>
            </div>
          </Link>
          <Link to={`/work/${nextProject.slug}`} className="group flex items-center gap-3 text-muted-foreground hover:text-[hsl(220,80%,55%)] transition-colors text-right sm:ml-auto">
            <div>
              <span className="text-xs uppercase tracking-wider font-sans">Next</span>
              <p className="font-serif text-lg text-foreground group-hover:text-[hsl(220,80%,55%)] transition-colors">{nextProject.title}</p>
            </div>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </main>
  );
};

const CaseSection = ({ icon, title, children, last }: { icon: React.ReactNode; title: string; children: React.ReactNode; last?: boolean }) => (
  <section className={last ? "" : "pb-0"}>
    <div className="flex items-center gap-3 mb-5">
      <div className="w-9 h-9 rounded-full bg-[hsl(220,80%,55%)]/10 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground">{title}</h2>
    </div>
    <div className="ml-0 mb-10">
      {children}
    </div>
    {!last && <div className="border-t border-border mb-10" />}
  </section>
);

export default ProjectDetail;
