import { useState } from "react";
import SectionLabel from "@/components/SectionLabel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Wrench, ArrowRight, Download, Quote, X } from "lucide-react";

const experience = [
  {
    role: "Senior Product Designer",
    company: "Freelance / Contract",
    period: "2023 — Present",
    description: "Leading end-to-end product design for clients across fintech, proptech, and edtech. Driving user research, design systems, and cross-functional collaboration.",
  },
  {
    role: "Product Designer",
    company: "EcoBank Digital",
    period: "2021 — 2023",
    description: "Redesigned core banking flows, improving task completion rates and reducing support tickets through user-centered design.",
  },
  {
    role: "UI/UX Designer",
    company: "Startup Studio",
    period: "2019 — 2021",
    description: "Designed and shipped mobile and web products from 0→1 across social impact, food-tech, and utility platforms.",
  },
];

const designPhilosophy = [
  "User research isn't optional—it's the foundation",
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
    <>
      <main>
        {/* Hero with avatar — centered */}
        <section className="max-w-4xl mx-auto px-6 py-20">
          <motion.div {...fadeUp} className="flex flex-col items-center text-center">
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="w-[14.5rem] h-[14.5rem] rounded-full bg-muted border-2 border-border flex items-center justify-center overflow-hidden">
                <span className="text-5xl font-serif text-muted-foreground">JS</span>
              </div>
            </motion.div>
            <SectionLabel>About</SectionLabel>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mt-3 mb-6">
              About Me
            </h1>
            <p className="text-lg text-foreground font-sans leading-relaxed max-w-2xl font-semibold">
              I'm Joseph, a product designer passionate about creating digital experiences that make a real difference in people's lives.
            </p>
          </motion.div>
        </section>

        {/* My Story — left aligned */}
        <section className="border-t border-border">
          <div className="max-w-4xl mx-auto px-6 py-16">
            <motion.div {...fadeUp}>
              <SectionLabel>My Story</SectionLabel>
              <p className="text-muted-foreground font-sans leading-relaxed max-w-2xl mt-4">
                With experience spanning fintech, proptech, edtech, SaaS, and social impact, I've helped startups and enterprises ship products that are intuitive, scalable, and beautiful. I believe in deep user understanding, collaborative processes, and never settling for "good enough."
              </p>
            </motion.div>
          </div>
        </section>

        {/* Skills */}
        <section className="bg-card border-t border-border">
          <div className="max-w-4xl mx-auto px-6 py-16">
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
        <section className="max-w-4xl mx-auto px-6 py-16">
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
                  <p className="text-sm font-medium text-accent font-sans mb-2">{exp.company}</p>
                  <p className="text-sm text-muted-foreground font-sans leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="bg-card border-t border-border">
          <div className="max-w-4xl mx-auto px-6 py-16">
            <motion.div {...fadeUp}>
              <SectionLabel>Education</SectionLabel>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mt-3 mb-10">
                Learning & Certifications
              </h2>
            </motion.div>
            <div className="space-y-0">
              {education.map((edu, i) => (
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
                      <GraduationCap size={16} className="text-muted-foreground" />
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                      <h3 className="font-serif text-lg font-semibold text-foreground">{edu.degree}</h3>
                      <span className="text-xs text-muted-foreground font-sans tracking-wide">{edu.period}</span>
                    </div>
                    <p className="text-sm text-muted-foreground font-sans">{edu.school}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Tools */}
        <section className="max-w-4xl mx-auto px-6 py-16">
          <motion.div {...fadeUp}>
            <SectionLabel>Tools</SectionLabel>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mt-3 mb-6">
              <Wrench size={20} className="inline mr-2 text-muted-foreground" />
              Tools I Use
            </h2>
            <div className="flex flex-wrap gap-2">
              {tools.map(tool => (
                <Badge key={tool} variant="outline" className="font-sans text-xs px-3 py-1.5 rounded-full hover:border-accent hover:text-accent transition-colors">
                  {tool}
                </Badge>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Let's Work Together */}
        <section className="bg-card border-t border-border">
          <div className="max-w-4xl mx-auto px-6 py-20 text-center">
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
                  <a href="/resume.pdf" download>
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
      <Footer />
    </>
  );
};

export default About;
