import SectionLabel from "@/components/SectionLabel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Briefcase, ArrowRight, Download, Quote, Wrench } from "lucide-react";
import josephPortrait from "@/assets/joseph-portrait.jpg";
import { SectionDoodle, ConnectDoodle } from "@/components/Doodles";
import ToolIcon from "@/components/ToolIcon";

const experience = [
  {
    role: "Product Designer",
    company: "LINTECH GROUP  UK, London",
    workType: "",
    period: "Jan 2024 — Present",
    description: "I drive product optimization through UX research and iterative prototyping, delivering over 30 interface designs that balance technical requirements with user satisfaction.",
  },
  {
    role: "UX Product Designer",
    company: "MOTOPAY Lagos, NG",
    workType: "Hybrid / Full-time",
    period: "Jan 2023 — Feb 2024",
    description: "I lead the end to end design of accessible B2B and marketplace products by translating user research into high fidelity mockups and interaction designs that effectively communicate product vision.",
  },
  {
    role: "Senior User Experience Designer",
    company: "SUJIMOTO",
    workType: "Onsite / Full-time",
    period: "Dec 2021 — Jan 2023",
    description: "I spearheaded user centered design initiatives for web and mobile platforms, managing multiple projects simultaneously and optimizing landing pages to achieve a 32% increase in annual revenue.",
  },
];

const designPhilosophy = [
  "User research isn't optional, it's the foundation",
  "Simplicity is the ultimate sophistication",
  "Design with empathy, validate with data",
  "Good design is good business",
];

// Tools grouped by how they sit in the workflow, presented as an interactive field
const toolGroups = [
  {
    label: "Design & Creative",
    items: ["Figma", "Photoshop", "Illustrator", "Adobe XD", "Adobe Creative Cloud", "Microsoft Softwares", "3D & Mockups"],
  },
  {
    label: "Prototyping & Build",
    items: ["Framer", "Lottie", "Wix", "WordPress", "Fusion", "n8n", "OpenAI API", "Vapi", "ElevenLabs", "REST APIs", "Webhooks"],
  },
  {
    label: "Research & Collaboration",
    items: ["Miro", "FigJam", "Notion", "Maze", "Hotjar", "Microsoft Clarity", "GA4", "Google Sheets", "Jira", "ClickUp"],
  },
  {
    label: "AI & Engineering",
    items: ["Claude", "ChatGPT", "Cursor", "VSCode", "GitHub", "Supabase", "Vercel", "Expo", "Javascript", "HTML", "CSS", "Prompt Engineer"],
  },
];

const skills = [
  "Strategic Business Analyst", "Creative Thinking",
  "Product Strategy", "User Research", "Interaction Design",
  "Design Systems", "Prototyping", "Usability Testing",
  "QA Testing", "A/B Testing", "AI Automation", "Intelligent Workflow",
  "Visual Design", "Information Architecture",
  "Logo & Graphic Designer", "Prompt Engineer",
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45, ease: "easeOut" as const },
};

/** Small superscript reference marker, editorial style */
const Sup = ({ n }: { n: number }) => (
  <sup className="ml-0.5 font-serif text-[0.6em] font-semibold text-warm">{n}</sup>
);

const About = () => {
  return (
      <main>
        {/* Hero with avatar — centered */}
        <section className="relative max-w-4xl mx-auto px-6 py-14">
          <SectionDoodle position="right" />
          <motion.div {...fadeUp} className="flex flex-col items-center text-center">
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="w-[14rem] h-[14rem] rounded-full bg-muted border-2 border-border flex items-center justify-center overflow-hidden">
                <img src={josephPortrait} alt="Joseph Sanyaolu" className="w-full h-full object-cover object-[center_30%] scale-[1.15]" />
              </div>
            </motion.div>
            <SectionLabel>About Me</SectionLabel>
            <p className="text-lg md:text-xl text-foreground font-sans leading-relaxed max-w-2xl font-semibold mt-4">
              Joseph, is a <span className="text-highlight">Civil Engineer</span> by study, <span className="text-highlight">UX Focused Product Designer</span>, and <span className="thin-underline">AI Prompt Engineer</span>, building simple yet thoughtful digital products grounded in real user needs.<Sup n={1} />
            </p>
            <p className="text-lg md:text-xl text-foreground font-sans leading-relaxed max-w-2xl font-semibold mt-4">
              He combines structured engineering thinking with design and AI to turn complex problems into practical, user centered solutions that improve everyday experiences 🎯✨<Sup n={2} />
            </p>
            {/* Footnotes, editorial style */}
            <div className="mt-8 w-full max-w-2xl space-y-1.5 text-left">
              <p className="flex items-center gap-2 text-xs text-muted-foreground font-sans">
                <span className="font-serif text-warm font-semibold">1</span>
                Measured product outcomes across fintech, growth and EdTech work
              </p>
              <p className="flex items-center gap-2 text-xs text-muted-foreground font-sans">
                <span className="font-serif text-warm font-semibold">2</span>
                32% annual revenue lift, 62% referral conversion increase, 1.6k+ global user reach
              </p>
            </div>
          </motion.div>
        </section>

        {/* My Story — left aligned */}
        <section className="border-t border-border">
          <div className="max-w-4xl mx-auto px-6 py-12">
            <motion.div {...fadeUp}>
              <SectionLabel>My Story</SectionLabel>
              <p className="text-muted-foreground font-sans text-base leading-loose max-w-2xl mt-4">
                With a strong foundation in <span className="text-highlight">Graphics and Logo design</span>, I transitioned into product design to create thoughtful, user centered digital experiences. I focus on understanding user behavior, simplifying complexity, and delivering solutions that <span className="thin-underline">align user needs with business goals</span>.
              </p>
              <p className="text-muted-foreground font-sans text-base leading-loose max-w-2xl mt-4">
                Since then, I've worked across fintech, edtech, SaaS, and e-commerce products, spanning multiple business models, where I've helped teams translate ideas into scalable, user centered experiences with measurable impact. My work focuses on improving product outcomes through thoughtful design decisions, strong collaboration, and a focus on measurable outcomes.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Skills */}
        <section className="bg-card border-t border-border">
          <div className="max-w-4xl mx-auto px-6 py-12">
            <motion.div {...fadeUp}>
              <SectionLabel>Skills</SectionLabel>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mt-3 mb-6">
                What I Do
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <Badge key={skill} variant="secondary" className="font-sans text-xs px-3 py-1.5 rounded-full">
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Experience */}
        <section className="max-w-4xl mx-auto px-6 py-12">
          <motion.div {...fadeUp}>
            <SectionLabel>Experience</SectionLabel>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mt-3 mb-10">
              Most Recent Work Environment
            </h2>
          </motion.div>
          <div className="space-y-0">
            {experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex gap-4 py-8 border-b border-border last:border-b-0"
              >
                <div className="flex-shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                    <Briefcase size={16} className="text-muted-foreground" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                    <h3 className="font-serif text-lg font-semibold text-foreground">{exp.role}</h3>
                    <span className="text-xs text-muted-foreground font-sans tracking-wide">{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-sm font-medium text-accent font-sans">{exp.company}</p>
                    {exp.workType && (
                      <span className="text-xs text-accent/70 font-sans">{exp.workType}</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground font-sans leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Design Philosophy */}
        <section className="bg-card border-t border-border">
          <div className="max-w-4xl mx-auto px-6 py-12">
            <motion.div {...fadeUp}>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full bg-warm/10 flex items-center justify-center">
                  <Quote size={18} className="text-warm" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground">
                  Design Philosophy
                </h2>
              </div>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {designPhilosophy.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="p-6 rounded-2xl border border-border bg-background transition-colors hover:border-accent/40"
                >
                  <p className="font-serif text-lg font-medium text-foreground">
                    <span className="mr-2 font-serif text-sm text-warm/70">{String(i + 1).padStart(2, "0")}</span>
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Tools — grouped, interactive field instead of a flat badge grid */}
        <section className="max-w-4xl mx-auto px-6 py-12">
          <motion.div {...fadeUp}>
            <SectionLabel>Tools</SectionLabel>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mt-3 mb-8">
              <Wrench size={20} className="inline mr-2 text-muted-foreground" />
              Tools I Use
            </h2>
            <div className="space-y-6">
              {toolGroups.map((group, gi) => (
                <motion.div
                  key={group.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: gi * 0.06 }}
                  className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6 border-b border-border/70 pb-5 last:border-b-0"
                >
                  <span className="sm:w-44 flex-shrink-0 pt-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground font-sans">
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tool) => (
                      <motion.span
                        key={tool}
                        whileHover={{ y: -3, scale: 1.04 }}
                        transition={{ type: "spring", stiffness: 400, damping: 18 }}
                        className="inline-flex cursor-default items-center rounded-full border border-border bg-background px-3 py-1.5 font-sans text-xs text-foreground/85 transition-colors hover:border-accent/50 hover:text-foreground hover:shadow-sm"
                      >
                        <ToolIcon name={tool} />
                        {tool}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Let's Work Together */}
        <section className="relative bg-card border-t border-border">
          <ConnectDoodle />
          <div className="max-w-4xl mx-auto px-6 py-14 text-center">
            <motion.div {...fadeUp}>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground font-sans">
                Let's Connect
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-4 mb-4">
                Let's work together
              </h2>
              <p className="text-muted-foreground font-sans mb-10 max-w-md mx-auto">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" size="lg" className="gap-2" asChild>
                  <a href="https://drive.google.com/file/d/1MhZtRX4DBzkftmCYSNp_iHGfB3G9urQx/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                    <Download size={16} />
                    Download Resume
                  </a>
                </Button>
                <Button asChild size="lg" className="gap-2">
                  <Link to="/contact">
                    Get in Touch
                    <ArrowRight size={16} />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
  );
};

export default About;
