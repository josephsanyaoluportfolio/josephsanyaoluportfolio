import SectionLabel from "@/components/SectionLabel";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Wrench } from "lucide-react";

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

const education = [
  {
    degree: "B.Sc. Computer Science",
    school: "University of Lagos",
    period: "2015 — 2019",
  },
  {
    degree: "Google UX Design Certificate",
    school: "Coursera",
    period: "2021",
  },
];

const tools = [
  "Figma", "Framer", "Adobe XD", "Photoshop", "Illustrator",
  "Miro", "FigJam", "Notion", "Jira", "Maze", "Hotjar", "Lottie",
];

const skills = [
  "Product Strategy", "User Research", "Interaction Design",
  "Design Systems", "Prototyping", "Usability Testing",
  "Visual Design", "Information Architecture",
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const About = () => {
  return (
    <main>
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <motion.div {...fadeUp}>
          <SectionLabel>About</SectionLabel>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mt-3 mb-6">
            About Me
          </h1>
          <p className="text-lg text-muted-foreground font-sans leading-relaxed max-w-2xl mb-6">
            I'm Joseph Sanyaolu — a product designer passionate about creating meaningful digital experiences that solve real problems. I work at the intersection of empathy, strategy, and craft to deliver outcomes that matter for users and businesses alike.
          </p>
          <p className="text-muted-foreground font-sans leading-relaxed max-w-2xl">
            With experience spanning fintech, proptech, edtech, SaaS, and social impact, I've helped startups and enterprises ship products that are intuitive, scalable, and beautiful. I believe in deep user understanding, collaborative processes, and never settling for "good enough."
          </p>
        </motion.div>
      </section>

      {/* Skills */}
      <section className="bg-card">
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
            Where I've Worked
          </h2>
        </motion.div>
        <div className="space-y-0">
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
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
      <section className="bg-card">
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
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
    </main>
  );
};

export default About;
