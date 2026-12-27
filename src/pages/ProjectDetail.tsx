import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, Target, Zap, Search, Compass, Award, Settings, Trophy, Clock, Sparkles, PlayCircle, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProjectBySlug, getAllProjects } from "@/data/projects";
import { motion } from "framer-motion";
import ImageLightbox from "@/components/ImageLightbox";
import VideoLightbox from "@/components/VideoLightbox";
import AutoPlayVideo from "@/components/AutoPlayVideo";
import CaseStudyNav from "@/components/CaseStudyNav";
import AmbientBackground, { Glow } from "@/components/AmbientBackground";
import { prototypeBySlug } from "@/data/prototypeVideos";

const paragraphsForView = (content: string, limit: number) =>
  content.split("\n\n").filter((paragraph) => paragraph.trim()).slice(0, limit);

const itemsForView = (items: string[], limit: number) => items.slice(0, limit);

// C. Per-project atmospheric treatment. Background only, no layout changes.
const caseAtmosphere: Record<string, { gradient: string; accent: string }> = {
  "paytal-fintech": {
    gradient: "linear-gradient(180deg, #FCFBFE 0%, #F8F4FE 30%, #F3EEFD 70%, #FCFBFE 100%)",
    accent: "#6E56CF",
  },
  "vibed-eu": {
    gradient: "linear-gradient(180deg, #FDFCFA 0%, #FBF8F2 35%, #F5EFE6 70%, #FDFCFA 100%)",
    accent: "#E28A42",
  },
  "shooty-referral": {
    gradient: "linear-gradient(180deg, #FCFDFF 0%, #F6F9FD 35%, #EDF4FB 70%, #FCFDFF 100%)",
    accent: "#2563EB",
  },
  "dijos-ordering": {
    gradient: "linear-gradient(180deg, #FCFDFC 0%, #F7FBF7 35%, #EEF8F0 70%, #FCFDFC 100%)",
    accent: "#2F8F57",
  },
  "emozioni-edu": {
    gradient: "linear-gradient(180deg, #FCFEFD 0%, #F6FCFA 35%, #ECF8F3 70%, #FCFEFD 100%)",
    accent: "#1AAE9F",
  },
};

const buildCaseGlows = (accent: string): Glow[] => [
  // Ambient Glow 1 - upper region (Hero → Research)
  { color: accent, opacity: 0.03, size: "1200px", blur: "260px", position: { top: "8%", right: "-280px" } },
  // Ambient Glow 2 - middle (Design / UI - strongest tint)
  { color: accent, opacity: 0.04, size: "1300px", blur: "280px", position: { top: "42%", left: "-320px" } },
  // Ambient Glow 3 - lower (Outcome → neutral tail)
  { color: accent, opacity: 0.025, size: "1100px", blur: "260px", position: { bottom: "10%", right: "-260px" } },
];
import coverPaytal from "@/assets/cover-paytal.png";
import paytalDesignSystem from "@/assets/paytal-design-system.png";
import paytalUxHighlight from "@/assets/paytal-ux-highlight.png";
import paytalUiScreens from "@/assets/paytal-ui-screens.png";
import coverVibed from "@/assets/cover-vibed.png";
import vibedDesignSystem from "@/assets/vibed-design-system.png";
import vibedUxHighlight from "@/assets/vibed-ux-highlight.png";
import vibedUiScreens from "@/assets/vibed-ui-screens.png";
import coverShooty from "@/assets/cover-shooty.png";
import shootyDesignSystem from "@/assets/shooty-design-system.png";
import shootyUxHighlight from "@/assets/shooty-ux-highlight.png";
import shootyUiScreens from "@/assets/shooty-ui-screens.png";
import coverDijos from "@/assets/cover-dijos.png";
import dijosDesignSystem from "@/assets/dijos-design-system.png";
import dijosUxHighlight from "@/assets/dijos-ux-highlight.png";
import dijosUiScreens from "@/assets/dijos-ui-screens.png";
import coverEmozioni from "@/assets/cover-emozioni.png";
import emozionUxHighlight from "@/assets/emozioni-ux-highlight.png";
import emozionDesignSystem from "@/assets/emozioni-design-system.png";
import emozionUiScreens from "@/assets/emozioni-ui-screens.png";

const coverImages: Record<string, string> = {
  "paytal-fintech": coverPaytal,
  "vibed-eu": coverVibed,
  "shooty-referral": coverShooty,
  "dijos-ordering": coverDijos,
  "emozioni-edu": coverEmozioni,
};

const explorationImages: Record<string, Record<string, string>> = {
  "paytal-fintech": {
    "UX Highlight": paytalUxHighlight,
    "Design System": paytalDesignSystem,
    "Some UI Screens": paytalUiScreens,
  },
  "vibed-eu": {
    "UX Highlight": vibedUxHighlight,
    "Design System": vibedDesignSystem,
    "Some UI Screens": vibedUiScreens,
  },
  "shooty-referral": {
    "UX Highlight": shootyUxHighlight,
    "Design System": shootyDesignSystem,
    "Some UI Screens": shootyUiScreens,
  },
  "dijos-ordering": {
    "UX Highlight": dijosUxHighlight,
    "Design System": dijosDesignSystem,
    "Some UI Screens": dijosUiScreens,
  },
  "emozioni-edu": {
    "UX Highlight": emozionUxHighlight,
    "Design System": emozionDesignSystem,
    "Some UI Screens": emozionUiScreens,
  },
};

const sectionIcons: Record<string, React.ReactNode> = {
  overview: <Lightbulb size={20} className="text-accent" />,
  problem: <Target size={20} className="text-accent" />,
  role: <Zap size={20} className="text-accent" />,
  research: <Search size={20} className="text-accent" />,
  exploration: <Compass size={20} className="text-accent" />,
  solution: <Award size={20} className="text-accent" />,
  decisions: <Settings size={20} className="text-accent" />,
  outcome: <Trophy size={20} className="text-accent" />,
  improve: <Sparkles size={20} className="text-accent" />,
};

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug || "");
  const allProjects = getAllProjects();
  const [detailMode, setDetailMode] = useState<"detailed" | "tldr">("detailed");
  const [lightboxOpen, setLightboxOpen] = useState<string | null>(null);
  const [heroLightbox, setHeroLightbox] = useState(false);
  const [protoOpen, setProtoOpen] = useState(false);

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

  const hasCoverImage = coverImages[project.slug];
  const explorationLabels = project.explorationLabels || ["UX Highlight", "Design System", "Some UI Screens"];
  const selectedExplorationImage = lightboxOpen ? explorationImages[project.slug]?.[lightboxOpen] : undefined;
  const isUiScreens = lightboxOpen === "Some UI Screens";
  const prototype = prototypeBySlug[project.slug];
  const atmosphere = caseAtmosphere[project.slug];
  const navSections = [
    { id: "case-overview", label: "Overview" },
    { id: "case-problem", label: "Problem & Goal" },
    ...(project.successMetrics ? [{ id: "case-metrics", label: "Success Metrics" }] : []),
    { id: "case-role", label: "My Role" },
    { id: "case-insights", label: "Key Insights" },
    ...(prototype ? [{ id: "case-prototype", label: "Prototype" }] : []),
    { id: "case-exploration", label: "Design Exploration" },
    { id: "case-decisions", label: "Key Decisions" },
    { id: "case-solution", label: "Final Solution" },
    { id: "case-outcome", label: "Outcome & Impact" },
    { id: "case-improve", label: "What I'd Improve Next" },
  ];


  return (
    <main className="relative overflow-hidden" style={atmosphere ? { background: atmosphere.gradient } : undefined}>
      {atmosphere && <AmbientBackground glows={buildCaseGlows(atmosphere.accent)} />}
      <CaseStudyNav sections={navSections} />
      <div className="relative z-10">
      {/* Header section */}
      <div className="max-w-4xl mx-auto px-6 pt-12 md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors font-sans mb-8">
            <ArrowLeft size={14} /> Back to Work
          </Link>

          <Badge variant="secondary" className="font-sans text-xs mb-4 rounded-full">{project.category}</Badge>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-5 leading-tight">{project.title}</h1>
          <p className="text-lg md:text-xl text-muted-foreground font-sans leading-relaxed max-w-2xl italic">{project.description}</p>

          <div className="border-t border-border my-8" />

          <div className="flex flex-wrap items-center gap-8 mb-4">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-muted-foreground" />
              <div>
                <span className="text-xs text-muted-foreground font-sans block">Timeline</span>
                <span className="text-sm font-medium text-foreground font-sans">{project.timeline}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-10">
            {project.tags.map((tag) => (
              <span key={tag} className="text-sm text-muted-foreground font-sans">{tag}</span>
            ))}
          </div>

          <div className="mb-10 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground font-sans">
              Case study view
            </span>
            <div role="group" aria-label="Case study detail level" className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/60 p-1">
              <Button
                type="button"
                size="sm"
                variant={detailMode === "detailed" ? "default" : "ghost"}
                aria-pressed={detailMode === "detailed"}
                onClick={() => setDetailMode("detailed")}
                className="h-8 px-4"
              >
                Detailed
              </Button>
              <Button
                type="button"
                size="sm"
                variant={detailMode === "tldr" ? "default" : "ghost"}
                aria-pressed={detailMode === "tldr"}
                onClick={() => setDetailMode("tldr")}
                className="h-8 px-4"
              >
                TL;DR
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full-width hero image */}
      <div
        className="w-full bg-muted aspect-[21/9] flex items-center justify-center mb-16 cursor-pointer hover:opacity-90 transition-opacity overflow-hidden"
        onClick={() => setHeroLightbox(true)}
      >
        {hasCoverImage ? (
          <img src={hasCoverImage} alt={project.title} className="w-full h-full object-cover" />
        ) : (
          <span className="text-6xl font-serif text-muted-foreground/40">{project.title.charAt(0)}</span>
        )}
      </div>
      <ImageLightbox isOpen={heroLightbox} onClose={() => setHeroLightbox(false)} label={project.title}>
        <div className="aspect-[16/9] bg-muted flex items-center justify-center overflow-hidden">
          {hasCoverImage ? (
            <img src={hasCoverImage} alt={project.title} className="w-full h-full object-cover" />
          ) : (
            <span className="text-6xl font-serif text-muted-foreground/40">{project.title.charAt(0)}</span>
          )}
        </div>
      </ImageLightbox>

      {/* Content Sections */}
      <div className="max-w-4xl mx-auto px-6">
        <div className="space-y-0">
          <CaseSection id="case-overview" icon={sectionIcons.overview} title="Overview" index={navSections.findIndex((section) => section.id === "case-overview")}>
            {paragraphsForView(project.overview, detailMode === "detailed" ? Number.MAX_SAFE_INTEGER : 1).map((p, i) => (
              <p key={i} className="text-muted-foreground font-sans leading-relaxed text-base mb-4 last:mb-0">{p}</p>
            ))}
          </CaseSection>

          <CaseSection id="case-problem" icon={sectionIcons.problem} title="Problem & Goal" index={navSections.findIndex((section) => section.id === "case-problem")}>
            {paragraphsForView(project.problemGoal, detailMode === "detailed" ? Number.MAX_SAFE_INTEGER : 1).map((p, i) => (
              <p key={i} className="text-muted-foreground font-sans leading-relaxed text-base mb-4 last:mb-0">{p}</p>
            ))}
          </CaseSection>

          {project.successMetrics && (
            <CaseSection id="case-metrics" icon={<Target size={20} className="text-accent" />} title="Success Metrics" index={navSections.findIndex((section) => section.id === "case-metrics")}>
              <ul className="space-y-4">
                {itemsForView(project.successMetrics, detailMode === "detailed" ? Number.MAX_SAFE_INTEGER : 3).map((item, i) => (
                  <li key={i} className="flex gap-3 text-muted-foreground font-sans leading-relaxed">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-accent flex items-center justify-center mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-accent" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </CaseSection>
          )}

          <CaseSection id="case-role" icon={sectionIcons.role} title="My Role" index={navSections.findIndex((section) => section.id === "case-role")}>
            {paragraphsForView(project.roleDetail, detailMode === "detailed" ? Number.MAX_SAFE_INTEGER : 1).map((p, i) => (
              <p key={i} className="text-muted-foreground font-sans leading-relaxed text-base mb-4 last:mb-0">{p}</p>
            ))}
          </CaseSection>

          <CaseSection id="case-insights" icon={sectionIcons.research} title="Key Insights" index={navSections.findIndex((section) => section.id === "case-insights")}>
            <ul className="space-y-4">
              {(detailMode === "detailed" ? project.researchInsights : itemsForView(project.researchInsights, 3)).map((insight, i) => (
                <li key={i} className="flex gap-3 text-muted-foreground font-sans leading-relaxed">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-accent flex items-center justify-center mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                  </span>
                  {insight}
                </li>
              ))}
            </ul>
          </CaseSection>

          {prototype && (
            <CaseSection id="case-prototype" icon={<PlayCircle size={20} className="text-accent" />} title="Prototype" index={navSections.findIndex((section) => section.id === "case-prototype")}>
              <p className="text-muted-foreground font-sans leading-relaxed text-base mb-5">
                A short walkthrough of the working prototype. Tap to open the full mobile experience.
              </p>
              <button
                type="button"
                onClick={() => setProtoOpen(true)}
                className="group relative block w-full max-w-3xl mx-auto rounded-xl border border-border bg-black overflow-hidden hover:border-accent/30 transition-colors"
              >
                <AutoPlayVideo
                  src={prototype.preview}
                  poster={prototype.poster}
                  className="w-full h-auto max-h-[60vh] object-contain mx-auto"
                />
                <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="w-16 h-16 rounded-full bg-black/45 text-white flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                    <Play size={28} className="ml-1" />
                  </span>
                </span>
                <span className="absolute top-3 left-3 rounded-full bg-black/55 text-white px-3 py-1 text-[11px] font-sans backdrop-blur-sm">
                  Video prototype
                </span>
              </button>
              <VideoLightbox
                open={protoOpen}
                items={[{ full: prototype.full, poster: prototype.poster }]}
                onClose={() => setProtoOpen(false)}
              />
            </CaseSection>
          )}

          <CaseSection id="case-exploration" icon={sectionIcons.exploration} title="Design Exploration" index={navSections.findIndex((section) => section.id === "case-exploration")}>

            {paragraphsForView(project.designExploration, detailMode === "detailed" ? Number.MAX_SAFE_INTEGER : 1).map((p, i) => (
              <p key={i} className="text-muted-foreground font-sans leading-relaxed text-base mb-4">{p}</p>
            ))}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              {explorationLabels.map((label) => {
                const previewImage = explorationImages[project.slug]?.[label];

                return (
                  <div
                    key={label}
                    className="group relative aspect-[4/3] bg-muted rounded-lg border border-border flex items-center justify-center hover:border-accent/30 transition-colors cursor-pointer overflow-hidden"
                    onClick={() => setLightboxOpen(label)}
                  >
                    {previewImage ? (
                      <img src={previewImage} alt={`${project.title} ${label}`} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" style={{ imageRendering: 'auto' }} loading="eager" />
                    ) : (
                      <span className="text-sm text-muted-foreground font-sans">{label}</span>
                    )}
                    <span className="absolute left-3 bottom-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground font-sans">
                      {project.explorationCaptions?.[label] || label}
                    </span>
                  </div>
                );
              })}
            </div>
            {project.viewFullIdeaUrl && (
              <a
                href={project.viewFullIdeaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-foreground hover:text-accent transition-colors font-sans"
              >
                {project.viewFullIdeaLabel || "View full idea"} <ArrowRight size={14} />
              </a>
            )}
            <ImageLightbox isOpen={!!lightboxOpen} onClose={() => setLightboxOpen(null)} label={lightboxOpen || ""}>
              {selectedExplorationImage ? (
                <div className="bg-muted flex items-center justify-center overflow-hidden">
                  <img src={selectedExplorationImage} alt={`${project.title} ${lightboxOpen}`} className="w-full h-auto max-h-[85vh] object-contain" style={{ imageRendering: 'auto' }} loading="eager" />
                </div>
              ) : undefined}
            </ImageLightbox>
          </CaseSection>

          <CaseSection id="case-decisions" icon={sectionIcons.decisions} title="Key Decisions" index={navSections.findIndex((section) => section.id === "case-decisions")}>
            <ul className="space-y-4">
              {(detailMode === "detailed" ? project.keyDecisions : itemsForView(project.keyDecisions, 3)).map((decision, i) => (
                <li key={i} className="flex gap-3 text-muted-foreground font-sans leading-relaxed">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-accent flex items-center justify-center mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                  </span>
                  {decision}
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseSection id="case-solution" icon={sectionIcons.solution} title="Final Solution" index={navSections.findIndex((section) => section.id === "case-solution")}>
            {paragraphsForView(project.finalSolution, detailMode === "detailed" ? Number.MAX_SAFE_INTEGER : 1).map((p, i) => (
              <p key={i} className="text-muted-foreground font-sans leading-relaxed text-base mb-4 last:mb-0">{p}</p>
            ))}
          </CaseSection>

          <CaseSection id="case-outcome" icon={sectionIcons.outcome} title="Outcome & Impact" index={navSections.findIndex((section) => section.id === "case-outcome")}>
            <div className="bg-muted/60 rounded-lg p-6 border border-border">
              {project.outcomeHighlight ? (
                <p className="text-foreground font-sans leading-relaxed text-base mb-4">
                  {project.outcomeHighlight.before}
                  <span className="text-accent font-semibold">{project.outcomeHighlight.accent}</span>
                  {project.outcomeHighlight.after}
                </p>
              ) : (
                paragraphsForView(project.outcomeReflection, detailMode === "detailed" ? Number.MAX_SAFE_INTEGER : 1).map((p, i) => (
                  <p key={i} className="text-foreground font-sans leading-relaxed text-base mb-4 last:mb-0">{p}</p>
                ))
              )}
              {project.outcomeMetrics && (
                <ul className="space-y-3 mt-2">
                  {project.outcomeMetrics.map((item, i) => (
                    <li key={i} className="flex gap-3 text-foreground font-sans leading-relaxed">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-accent flex items-center justify-center mt-0.5">
                        <span className="w-2 h-2 rounded-full bg-accent" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </CaseSection>

          <CaseSection id="case-improve" icon={sectionIcons.improve} title="What I'd Improve Next" index={navSections.findIndex((section) => section.id === "case-improve")} last>
            <ul className="space-y-4">
              {(detailMode === "detailed" ? project.improveNext : itemsForView(project.improveNext, 3)).map((item, i) => (
                <li key={i} className="flex gap-3 text-muted-foreground font-sans leading-relaxed">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-accent flex items-center justify-center mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </CaseSection>
        </div>

        {/* Navigation between projects */}
        <div className="mt-16 pt-10 border-t border-border flex flex-col sm:flex-row justify-between gap-6 pb-20">
          <Link to={`/work/${prevProject.slug}`} className="group flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <div>
              <span className="text-xs uppercase tracking-wider font-sans">Previous</span>
              <p className="font-serif text-lg text-foreground group-hover:text-accent transition-colors">{prevProject.title}</p>
            </div>
          </Link>
          <Link to={`/work/${nextProject.slug}`} className="group flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors text-right sm:ml-auto">
            <div>
              <span className="text-xs uppercase tracking-wider font-sans">Next</span>
              <p className="font-serif text-lg text-foreground group-hover:text-accent transition-colors">{nextProject.title}</p>
            </div>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
      </div>
    </main>
  );
};

const CaseSection = ({ id, icon, title, children, last, index }: { id: string; icon: React.ReactNode; title: string; children: React.ReactNode; last?: boolean; index: number }) => (
  <motion.section
    id={id}
    className={last ? "scroll-mt-24" : "scroll-mt-24 pb-0"}
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: 0.05 }}
  >
    <div className="flex items-center gap-3 mb-5">
      <span className="w-6 flex-shrink-0 font-mono text-xs font-semibold text-warm">{String(index + 1).padStart(2, "0")}</span>
      <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground">{title}</h2>
    </div>
    <div className="ml-0 mb-10">
      {children}
    </div>
    {!last && <div className="border-t border-border mb-10" />}
  </motion.section>
);

export default ProjectDetail;
