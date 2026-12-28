import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock, Play, BookOpen, Target, Gauge, UserRound, Lightbulb, Smartphone, Compass, GitBranch, PackageCheck, TrendingUp, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProjectBySlug, getAllProjects } from "@/data/projects";
import { motion } from "framer-motion";
import ImageLightbox from "@/components/ImageLightbox";
import VideoLightbox from "@/components/VideoLightbox";
import AutoPlayVideo from "@/components/AutoPlayVideo";
import { caseDetails } from "@/data/caseDetails";
import CaseStudyNav from "@/components/CaseStudyNav";
import { Section, Paragraphs, Tiles, Rows, Rise } from "@/components/CaseSections";
import AmbientBackground, { Glow } from "@/components/AmbientBackground";
import { prototypeBySlug } from "@/data/prototypeVideos";

const paragraphsForView = (content: string, limit: number) =>
  content.split("\n\n").filter((paragraph) => paragraph.trim()).slice(0, limit);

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
  const full = detailMode === "detailed";
  const detail = caseDetails[project.slug];
  const num = (id: string) => navSections.findIndex((section) => section.id === id) + 1;
  const paragraphs = (text: string) => paragraphsForView(text, full ? Number.MAX_SAFE_INTEGER : 1);
  const list = (items: string[]) => (full ? items : items.slice(0, 3));
  // Split "Problem & Goal" copy into its two halves
  const parts = project.problemGoal.split("\n\n").filter((p) => !["Problem", "Goal"].includes(p.trim()));
  const goalAt = Math.max(1, parts.findIndex((p) => /^(The goal|Design a)/.test(p)));
  const problem = parts.slice(0, goalAt);
  const goal = parts.slice(goalAt);
  // Short lines without a full stop are responsibilities: show them as chips
  const roleLines = project.roleDetail.split("\n\n").filter((p) => p.trim() && p !== project.role);
  const roleChips = roleLines.filter((p) => p.length < 60 && !/[.:]$/.test(p));
  const roleText = roleLines.filter((p) => !roleChips.includes(p)).slice(0, full ? undefined : 1);


  return (
    <main className="relative overflow-clip" style={atmosphere ? { background: atmosphere.gradient } : undefined}>
      {atmosphere && <AmbientBackground glows={buildCaseGlows(atmosphere.accent)} />}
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

      {/* Content Sections: the list is scoped to this block, so it ends with the last section */}
      <div className="mx-auto max-w-6xl px-6 lg:grid lg:grid-cols-[13rem_minmax(0,48rem)] lg:justify-center lg:gap-14">
        <CaseStudyNav sections={navSections} />
        <div className="min-w-0 divide-y divide-border">
          {detail && (
            <Rise className="py-10">
              <div className="rounded-3xl border border-border bg-card p-6 transition-shadow duration-300 hover:shadow-lg md:p-8">
                <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-warm">TL;DR</p>
                <dl className="divide-y divide-border">
                  {([["Product", detail.tldr.product], ["Project", detail.tldr.project], ["My role", detail.tldr.role], ["Problem", detail.tldr.problem], ["Outcome", detail.tldr.outcome]] as const).map(([term, text]) => (
                    <div key={term} className="grid gap-1 py-3 sm:grid-cols-[7rem_1fr] sm:gap-4">
                      <dt className="font-sans text-xs font-semibold text-muted-foreground">{term}</dt>
                      <dd className="font-sans text-[15px] leading-relaxed text-foreground">{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Rise>
          )}

          <Section id="case-overview" icon={BookOpen} title="Overview" index={num("case-overview")}>
            <Paragraphs lead items={paragraphs(project.overview)} />
          </Section>

          <Section id="case-problem" icon={Target} title="Problem & Goal" index={num("case-problem")}>
            {full && detail && <div className="mb-6"><Paragraphs items={detail.context} /></div>}
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-6 transition-shadow duration-300 hover:shadow-lg">
                <h3 className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">The problem</h3>
                <Paragraphs items={full ? problem : problem.slice(0, 1)} />
              </div>
              <div className="rounded-2xl border border-foreground/15 bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
                <h3 className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-warm">The goal</h3>
                <Paragraphs items={goal} />
              </div>
            </div>
          </Section>

          {project.successMetrics && (
            <Section id="case-metrics" icon={Gauge} title="Success Metrics" index={num("case-metrics")}>
              <Rows items={list(project.successMetrics)} marker="ring" />
            </Section>
          )}

          <Section id="case-role" icon={UserRound} title="My Role" index={num("case-role")}>
            <Paragraphs items={roleText} />
            {full && roleChips.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {roleChips.map((chip) => (
                  <li key={chip} className="rounded-full border border-border bg-card px-3 py-1.5 font-sans text-xs text-foreground transition-transform hover:-translate-y-0.5">{chip}</li>
                ))}
              </ul>
            )}
          </Section>

          <Section id="case-insights" icon={Lightbulb} title="Key Insights" index={num("case-insights")}>
            <Tiles items={list(project.researchInsights)} />
          </Section>

          {prototype && (
            <Section id="case-prototype" icon={Smartphone} title="Prototype" index={num("case-prototype")}>
              <p className="mb-5 font-sans text-base leading-relaxed text-muted-foreground">
                A short walkthrough of the working prototype. Tap to open the full mobile experience.
              </p>
              <button
                type="button"
                onClick={() => setProtoOpen(true)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-border bg-black shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                <AutoPlayVideo src={prototype.preview} poster={prototype.poster} className="mx-auto h-auto max-h-[60vh] w-full object-contain" />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-transform group-hover:scale-110">
                    <Play size={28} className="ml-1" />
                  </span>
                </span>
              </button>
              <VideoLightbox open={protoOpen} items={[{ full: prototype.full, poster: prototype.poster }]} onClose={() => setProtoOpen(false)} />
            </Section>
          )}

          <Section id="case-exploration" icon={Compass} title="Design Exploration" index={num("case-exploration")}>
            <Paragraphs items={full && detail ? [detail.discovery, ...paragraphs(project.designExploration)] : paragraphs(project.designExploration)} />
            <div className="mt-6 grid grid-cols-2 gap-3">
              {explorationLabels.map((label, i) => {
                const previewImage = explorationImages[project.slug]?.[label];
                return (
                  <button
                    type="button"
                    key={label}
                    onClick={() => setLightboxOpen(label)}
                    className={`group relative overflow-hidden rounded-2xl border border-border bg-muted transition-shadow duration-300 hover:shadow-xl ${i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"}`}
                  >
                    {previewImage && (
                      <img src={previewImage} alt={`${project.title} ${label}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                    )}
                    <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 font-sans text-xs font-medium text-foreground">
                      {project.explorationCaptions?.[label] || label}
                    </span>
                  </button>
                );
              })}
            </div>
            {project.viewFullIdeaUrl && (
              <a href={project.viewFullIdeaUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-medium text-foreground transition-all hover:gap-3">
                {(project.viewFullIdeaLabel || "View full idea").replace(" →", "")} <ArrowRight size={14} />
              </a>
            )}
            <ImageLightbox isOpen={!!lightboxOpen} onClose={() => setLightboxOpen(null)} label={lightboxOpen || ""}>
              {selectedExplorationImage ? (
                <div className="flex items-center justify-center overflow-hidden bg-muted">
                  <img src={selectedExplorationImage} alt={`${project.title} ${lightboxOpen}`} className="h-auto max-h-[85vh] w-full object-contain" />
                </div>
              ) : undefined}
            </ImageLightbox>
          </Section>

          <Section id="case-decisions" icon={GitBranch} title="Key Decisions" index={num("case-decisions")}>
            <Rows items={list(project.keyDecisions)} notes={full ? detail?.decisionNotes : undefined} />
          </Section>

          <Section id="case-solution" icon={PackageCheck} title="Final Solution" index={num("case-solution")}>
            <div className="border-l-2 border-foreground pl-5 md:pl-7">
              {paragraphs(project.finalSolution).map((p, i) => (
                <p key={i} className="mb-4 font-serif text-xl leading-relaxed text-foreground last:mb-0 md:text-2xl">{p}</p>
              ))}
            </div>
          </Section>

          <Section id="case-outcome" icon={TrendingUp} title="Outcome & Impact" index={num("case-outcome")}>
            <div className="rounded-3xl bg-primary p-6 text-primary-foreground shadow-xl md:p-8">
              {project.outcomeHighlight ? (
                <p className="font-sans text-lg leading-relaxed">
                  {project.outcomeHighlight.before}
                  <span className="font-semibold text-warm-soft">{project.outcomeHighlight.accent}</span>
                  {project.outcomeHighlight.after}
                </p>
              ) : (
                paragraphs(project.outcomeReflection).map((p, i) => (
                  <p key={i} className={`mb-3 font-sans leading-relaxed last:mb-0 ${i === 0 ? "text-lg" : "text-base opacity-75"}`}>{p}</p>
                ))
              )}
              {detail?.metrics && (
                <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-4 border-t border-primary-foreground/15 pt-5">
                  {detail.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="font-serif text-3xl font-semibold">{m.value}</dt>
                      <dd className="max-w-[14rem] font-sans text-xs leading-snug opacity-75">{m.label}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {full && project.outcomeMetrics && (
                <ul className="mt-5 space-y-2 border-t border-primary-foreground/15 pt-5">
                  {project.outcomeMetrics.map((item) => (
                    <li key={item} className="flex gap-3 font-sans text-[15px] leading-relaxed opacity-85">
                      <span className="mt-2.5 h-px w-4 flex-shrink-0 bg-primary-foreground/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Section>

          <Section id="case-improve" icon={RefreshCw} title="What I'd Improve Next" index={num("case-improve")}>
            <Rows items={list(project.improveNext)} marker="ring" />
            {detail && (
              <div className="mt-8 border-l-2 border-foreground pl-5">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">What I learned</h3>
                <p className="mt-2 font-serif text-lg leading-relaxed text-foreground">{detail.reflection}</p>
              </div>
            )}
          </Section>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6">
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

export default ProjectDetail;
