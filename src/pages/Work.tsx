import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import SectionLabel from "@/components/SectionLabel";
import { getAllProjects, additionalWork } from "@/data/projects";
import { motion, AnimatePresence } from "framer-motion";
import coverPaytal from "@/assets/cover-paytal.png";
import coverVibed from "@/assets/cover-vibed.png";
import coverShooty from "@/assets/cover-shooty.png";
import coverDijos from "@/assets/cover-dijos.png";
import coverEmozioni from "@/assets/cover-emozioni.png";
import { SectionDoodle } from "@/components/Doodles";
import MoreUIProjects from "@/components/MoreUIProjects";
import { workMetrics } from "@/data/metrics";
import MonkeyPostCard from "@/components/MonkeyPostCard";
import AmbientBackground from "@/components/AmbientBackground";

const projectCovers: Record<string, string> = {
  "paytal-fintech": coverPaytal,
  "vibed-eu": coverVibed,
  "shooty-referral": coverShooty,
  "dijos-ordering": coverDijos,
  "emozioni-edu": coverEmozioni,
};

type Project = ReturnType<typeof getAllProjects>[number];

const cardTag = (p: Project) => (p.slug === "vibed-eu" ? "Socio-Tech" : p.category);

/* ---------------- Numbered index: 01..05, hover previews, click-to-jump ---------------- */
const WorkIndex = ({ projects }: { projects: Project[] }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const sections = projects
        .map((project) => document.getElementById(`work-${project.slug}`))
        .filter((section): section is HTMLElement => section !== null);
      if (sections.length < 2) return;
      const start = sections[0].getBoundingClientRect().top + window.scrollY;
      const last = sections[sections.length - 1];
      const end = last.getBoundingClientRect().bottom + window.scrollY;
      const track = Math.max(end - start, 1);
      setProgress(Math.min(1, Math.max(0, (window.scrollY + window.innerHeight * 0.55 - start) / track)));
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [projects]);

  const jump = (slug: string) => {
    const el = document.getElementById(`work-${slug}`);
    if (el) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: el.offsetTop - 88, behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <div className="relative mb-20">
      {/* Hover preview panel (desktop) */}
      <AnimatePresence>
        {hovered && projectCovers[hovered] && (
          <motion.div
            key={hovered}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-80 aspect-[16/10] rounded-xl overflow-hidden border border-border shadow-xl pointer-events-none z-20 bg-muted"
          >
            <img src={projectCovers[hovered]} alt="" className="w-full h-full object-cover" />
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        {projects.map((project, i) => (
          <button
            key={project.slug}
            type="button"
            onClick={() => jump(project.slug)}
            onMouseEnter={() => setHovered(project.slug)}
            onMouseLeave={() => setHovered((h) => (h === project.slug ? null : h))}
            onFocus={() => setHovered(project.slug)}
            onBlur={() => setHovered(null)}
            className="group w-full flex items-baseline gap-4 sm:gap-6 border-b border-border/70 py-5 sm:py-6 text-left first:pt-0 last:border-b-0 cursor-pointer"
          >
            <span className="font-serif text-sm text-warm flex-shrink-0 pt-1.5">
              {String(i + 1).padStart(2, "0")}
            </span>
              <span className="font-serif text-2xl md:text-4xl font-semibold text-foreground group-hover:text-accent transition-colors duration-200 leading-tight">
              {project.title}
            </span>
            <span className="ml-auto flex items-center gap-3 sm:gap-5 flex-shrink-0">
              <span className="hidden sm:inline text-xs text-muted-foreground font-sans">{cardTag(project)}</span>
              <span className="text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all duration-200">
                <ArrowRight size={18} />
              </span>
            </span>
          </button>
        ))}
      </div>
      <div
        role="progressbar"
        aria-label="Selected project reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        className="mt-5 h-px w-full overflow-hidden bg-border"
      >
        <div className="h-full origin-left bg-accent transition-transform duration-200" style={{ transform: `scaleX(${progress})` }} />
      </div>
      <p className="mt-4 text-xs text-muted-foreground font-sans">
        Select a number to jump straight to the project.
      </p>
    </div>
  );
};

/* ---------------- Progressive pinned-media presentation ---------------- */
const PinnedProject = ({ project, index }: { project: Project; index: number }) => (
  <section
    id={`work-${project.slug}`}
    className="scroll-mt-28 border-t border-border/60 py-14 sm:py-16 first:border-t-0"
  >
    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-14 items-start">
      {/* Pinned media */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="lg:sticky lg:top-24"
      >
        <Link to={`/work/${project.slug}`} className="group block">
          <div className="aspect-[16/10] rounded-xl border border-border bg-muted overflow-hidden shadow-sm group-hover:shadow-lg group-hover:border-accent/30 transition-all duration-300">
            {projectCovers[project.slug] ? (
              <img
                src={projectCovers[project.slug]}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover animate-banner-pan group-hover:[animation-play-state:paused]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-6xl font-serif text-muted-foreground/40">{project.title.charAt(0)}</span>
              </div>
            )}
          </div>
        </Link>
      </motion.div>

      {/* Copy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: 0.08 }}
      >
        <div className="flex items-center gap-4 mb-4">
          <span className="font-serif text-sm text-warm">{String(index + 1).padStart(2, "0")}</span>
          <Badge variant="secondary" className="font-sans text-xs rounded-full">{cardTag(project)}</Badge>
        </div>
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4 leading-tight">
          <Link to={`/work/${project.slug}`} className="hover:text-accent transition-colors">
            {project.title}
          </Link>
        </h2>
        <p className="text-muted-foreground font-sans leading-relaxed mb-6">{project.description}</p>
        <Link
          to={`/work/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-accent hover:gap-3 transition-all font-sans"
        >
          View Case Study <ArrowRight size={15} />
        </Link>
      </motion.div>
    </div>
  </section>
);

const Work = () => {
  const allProjects = getAllProjects();

  return (
    <main>
      {/* B. Featured region: continuous warm neutral canvas + 3 ambient lights */}
      <div
        className="relative"
        style={{ overflow: "clip", background:
          "linear-gradient(180deg, #FCFCFB 0%, #FAFAF8 25%, #F8F8F6 55%, #F6F7F5 80%, #FAFAF8 100%)" }}
      >
        <AmbientBackground
          glows={[
            // Beginning: cool neutral, top-left
            { color: "#F4F7FA", opacity: 0.9, size: "1200px", blur: "260px", position: { top: "-300px", left: "-300px" } },
            // Middle: soft lavender neutral, center-right
            { color: "#F8F5FB", opacity: 0.9, size: "1300px", blur: "280px", position: { top: "40%", right: "-320px" } },
            // Ending: warm neutral, bottom-left
            { color: "#FBF8F4", opacity: 0.9, size: "1200px", blur: "280px", position: { bottom: "-320px", left: "-260px" } },
          ]}
        />
        <div className="relative z-10">
          <div className="max-w-6xl mx-auto px-6 pt-14 pb-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <SectionLabel>Work</SectionLabel>
              <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mt-3 mb-4">
                Selected Projects
              </h1>
              <p className="text-muted-foreground font-sans mb-14 max-w-xl">
                A collection of product design work spanning fintech, e-commerce, edtech, and social impact.
              </p>
            </motion.div>

            {/* Numbered index */}
            <WorkIndex projects={allProjects} />

            {/* Progressive pinned-media presentation */}
            <div>
              {allProjects.map((project, i) => (
                <PinnedProject key={project.slug} project={project} index={i} />
              ))}
            </div>
          </div>

          {/* Monkey Post PWA - gallery card (not a case study) */}
          <MonkeyPostCard />

          {/* More UI explorations - horizontal auto-scroll */}
          <MoreUIProjects />
        </div>
      </div>

      {/* Neutral chapter break onward */}
      <div className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <SectionLabel>Additional Work</SectionLabel>
          <h2 className="font-serif text-3xl font-semibold text-foreground mt-3 mb-8">More Product Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {additionalWork.map((work, i) => (
              <motion.a
              href={work.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit the live ${work.title} website`}
              whileHover={{ y: -4 }}
                key={work.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group block rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:border-accent/30"
              >
                <Badge variant="secondary" className="mb-3 font-sans text-xs rounded-full">{work.category}</Badge>
                <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2">{work.title}</h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-3">{work.description}</p>
                {workMetrics[work.slug] && (
                  <dl className="mb-4 grid grid-cols-2 gap-3 border-t border-border pt-4">
                    {workMetrics[work.slug].map((m) => (
                      <div key={m.label}>
                        <dt className="font-serif text-xl font-semibold text-foreground">{m.value}</dt>
                        <dd className="font-sans text-xs leading-snug text-muted-foreground">{m.label}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <span className="inline-flex items-center gap-1 font-sans text-sm font-medium text-foreground transition-all group-hover:gap-2 group-hover:text-accent">
                  Visit live site <ExternalLink size={14} />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Explorations Section */}
      <div className="relative bg-[hsl(207,60%,97%)]">
        <SectionDoodle position="left" />
        <div className="max-w-6xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <SectionLabel>Explorations</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-3 mb-6">
              Other UI Explorations
            </h2>
            <p className="text-muted-foreground font-sans leading-relaxed max-w-2xl mx-auto mb-10">
              I occasionally share smaller UI experiments, layout explorations, and visual design studies on Behance. These help me explore new ideas and refine design craft outside structured product work.
            </p>
            <a
              href="https://www.behance.net/Josephsanyaolu_"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "lg", className: "gap-2" })}
            >
              View on Behance <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default Work;
