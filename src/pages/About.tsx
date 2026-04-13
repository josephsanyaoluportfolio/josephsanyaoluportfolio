import SectionLabel from "@/components/SectionLabel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Briefcase, Wrench, ArrowRight, Download, Quote } from "lucide-react";
import josephPortrait from "@/assets/joseph-portrait.png";
import { SectionDoodle, ConnectDoodle } from "@/components/Doodles";

const experience = [
  {
    role: "Product Designer",
    company: "LINTECH GROUP  UK, London",
    workType: "",
    period: "Jan 2024 — Present",
    description: "I drove product optimization through comprehensive UX research and iterative prototype testing, successfully delivering over 30 interface designs that aligned technical requirements with user satisfaction.",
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

const tools = [
  "Figma", "Framer", "Adobe XD", "Photoshop", "Illustrator",
  "Miro", "FigJam", "Notion", "Jira", "Maze", "Hotjar", "Lottie",
  "Claude", "VSCode", "ClickUp", "Microsoft Softwares", "Adobe Creative Cloud",
  "Fusion", "Wix", "3D & Mockups",
];

const skills = [
  "Strategic Business Analyst", "Creative Thinking",
  "Product Strategy", "User Research", "Interaction Design",
  "Design Systems", "Prototyping", "Usability Testing",
  "Visual Design", "Information Architecture",
  "Logo & Graphic Designer", "AI Engineering",
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45, ease: "easeOut" as const },
};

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
                <img src={josephPortrait} alt="Joseph Sanyaolu" className="w-full h-full object-cover object-[center_20%]" />
              </div>
            </motion.div>
            <SectionLabel>About Me</SectionLabel>
            <p className="text-lg text-foreground font-sans leading-relaxed max-w-2xl font-semibold mt-4">
              Joseph is a Civil Engineer, UX focused Product Designer and AI Engineer who enjoys creating simple, thoughtful, and easy to use digital experiences 💡
            </p>
            <p className="text-lg text-foreground font-sans leading-relaxed max-w-2xl font-semibold mt-4">
              He turns complex ideas into clear solutions, using user research and design thinking to build products that feel natural and genuinely helpful 🎯✨
            </p>
          </motion.div>
        </section>

        {/* My Story — left aligned */}
        <section className="border-t border-border">
          <div className="max-w-4xl mx-auto px-6 py-12">
            <motion.div {...fadeUp}>
              <SectionLabel>My Story</SectionLabel>
              <p className="text-muted-foreground font-sans leading-relaxed max-w-2xl mt-4">
                My journey into design began 2019 with a simple curiosity about why some digital products feel effortless while others feel frustrating. That curiosity grew into a passion for understanding people, breaking down complex problems, and designing solutions that genuinely improve how we interact with technology.
              </p>
              <p className="text-muted-foreground font-sans leading-relaxed max-w-2xl mt-4">
                Since then, I've worked across fintech, proptech, edtech, SaaS, and social impact products, helping teams transform ideas into thoughtful, scalable experiences. I believe great design happens at the intersection of empathy, clarity, and purpose.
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
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Quote size={18} className="text-accent" />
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
                  className="p-6 rounded-2xl border border-border bg-background"
                >
                  <p className="font-serif text-base font-medium text-foreground">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Tools */}
        <section className="max-w-4xl mx-auto px-6 py-12">
          <motion.div {...fadeUp}>
            <SectionLabel>Tools</SectionLabel>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mt-3 mb-6">
              <Wrench size={20} className="inline mr-2 text-muted-foreground" />
              Tools I Use
            </h2>
            <div className="flex flex-wrap gap-2">
              {tools.map(tool => (
                 <Badge key={tool} variant="outline" className="font-sans text-xs px-3 py-1.5 rounded-full">
                  {tool}
                </Badge>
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
                  <a href="https://resume.io/r/lqHTwZYBp" target="_blank" rel="noopener noreferrer" download="Joseph_Sanyaolu_Resume">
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
