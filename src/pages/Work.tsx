import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import SectionLabel from "@/components/SectionLabel";
import { getAllProjects, additionalWork } from "@/data/projects";
import { motion } from "framer-motion";
import coverPaytal from "@/assets/cover-paytal.png";
import coverVibed from "@/assets/cover-vibed.png";
import coverShooty from "@/assets/cover-shooty.png";
import coverDijos from "@/assets/cover-dijos.png";
import coverEmozioni from "@/assets/cover-emozioni.png";
import { SectionDoodle } from "@/components/Doodles";
import MoreUIProjects from "@/components/MoreUIProjects";
import MonkeyPostCard from "@/components/MonkeyPostCard";

const projectCovers: Record<string, string> = {
  "paytal-fintech": coverPaytal,
  "vibed-eu": coverVibed,
  "shooty-referral": coverShooty,
  "dijos-ordering": coverDijos,
  "emozioni-edu": coverEmozioni,
};

const Work = () => {
  const allProjects = getAllProjects();

  return (
    <main>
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
          <p className="text-muted-foreground font-sans mb-16 max-w-xl">
            A collection of product design work spanning fintech, e-commerce, edtech, and social impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-2">
          {allProjects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Link to={`/work/${project.slug}`} className="group block h-full">
                <div className="rounded-lg border border-border bg-card overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-accent/30 h-full">
                  <div className="aspect-[4/3] bg-muted flex items-center justify-center overflow-hidden">
                    {projectCovers[project.slug] ? (
                      <img src={projectCovers[project.slug]} alt={project.title} className="w-full h-full object-cover animate-banner-pan group-hover:[animation-play-state:paused]" />
                    ) : (
                      <span className="text-3xl font-serif text-muted-foreground group-hover:text-accent transition-colors">{project.title.charAt(0)}</span>
                    )}
                  </div>
                  <div className="p-6">
                    <Badge variant="secondary" className="mb-3 font-sans text-xs rounded-full">{project.slug === "vibed-eu" ? "Socio-Tech" : project.category}</Badge>
                    <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                    <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-4">{project.description}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-accent group-hover:gap-2 transition-all font-sans">
                      View Case Study <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Monkey Post PWA - gallery card (not a case study) */}
      <MonkeyPostCard />

      {/* More UI explorations - horizontal auto-scroll */}
      <MoreUIProjects />

      {/* More Product Work */}
      <div className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <SectionLabel>Additional Work</SectionLabel>
          <h2 className="font-serif text-3xl font-semibold text-foreground mt-3 mb-8">More Product Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {additionalWork.map((work, i) => (
              <motion.div
                key={work.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:shadow-lg hover:border-accent/30"
              >
                <Badge variant="secondary" className="mb-3 font-sans text-xs rounded-full">{work.category}</Badge>
                <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2">{work.title}</h3>
                <p className="text-sm text-muted-foreground font-sans leading-relaxed mb-3">{work.description}</p>
                <p className="text-xs text-muted-foreground font-sans mb-4">Available for download on iOS & Android</p>
                {work.liveUrl && (
                  <a href={work.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-accent hover:gap-2 transition-all font-sans">
                    View Live <ExternalLink size={14} />
                  </a>
                )}
              </motion.div>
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
