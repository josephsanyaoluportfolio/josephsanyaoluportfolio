import { onEmailClick } from "@/lib/email";
import SectionLabel from "@/components/SectionLabel";
import { motion } from "framer-motion";
import { Mail, Linkedin } from "lucide-react";
import { SectionDoodle } from "@/components/Doodles";

const contactCards = [
  {
    icon: Mail,
    title: "Email",
    description: "Drop me a line anytime",
    link: "mailto:josephsanyaolu22@gmail.com",
    linkText: "josephsanyaolu22@gmail.com",
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    description: "Let's connect professionally",
    link: "https://www.linkedin.com/in/josephsanyaolu22",
    linkText: "Connect on LinkedIn",
  },
  {
    icon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M22 7h-7V2H9v5H2v15h20V7zM9 4h6v3H9V4zm11 16H4V9h16v11zm-5-8h-2v2h-2v-2H9v-2h2V8h2v2h2v2z" />
      </svg>
    ),
    title: "Behance",
    description: "See my visual explorations",
    link: "https://www.behance.net/Josephsanyaolu_",
    target: "_blank",
    linkText: "View on Behance",
  },
  {
    icon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    title: "Twitter / X",
    description: "Follow me on X",
    link: "https://x.com/Dreamwurld_ng",
    linkText: "Follow on X",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45, ease: "easeOut" as const },
};

const Contact = () => {
  return (
      <main>
        <section className="relative max-w-4xl mx-auto px-6 py-14">
          <SectionDoodle position="left" />
          <motion.div {...fadeUp}>
            <SectionLabel>Get in Touch</SectionLabel>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mt-3 mb-6">
              Let's Create Something Together
            </h1>
            <p className="text-lg text-muted-foreground font-sans leading-relaxed max-w-2xl">
              These are <span className="text-highlight">selected highlights</span> from my work. Some projects aren't publicly available, but I'm happy to walk you through additional work and context on request.
            </p>
            <p className="text-lg text-muted-foreground font-sans leading-relaxed max-w-2xl mt-4">
              If you're exploring a relevant opportunity or see a potential fit, kindly feel free to <span className="thin-underline">reach out</span>. I'll get back to you shortly.
            </p>
          </motion.div>
        </section>

        <section className="bg-card border-t border-border">
          <div className="max-w-4xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactCards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.a
                    key={card.title}
                    href={card.link}
                    onClick={card.link.startsWith("mailto:") ? onEmailClick : undefined}
                    target={card.target ?? "_blank"}
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="group block p-6 rounded-2xl border border-border bg-background hover:border-accent/30 hover:shadow-md transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground mb-1">{card.title}</h3>
                    <p className="text-sm text-muted-foreground font-sans mb-3">{card.description}</p>
                    <span className="text-sm text-accent font-sans transition-colors group-hover:text-link group-hover:underline">{card.linkText}</span>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-6 py-16 text-center">
          <motion.div {...fadeUp}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-200 bg-green-50 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-sm font-sans text-green-700">Currently available for new projects</span>
            </div>
            <p className="text-muted-foreground font-sans italic max-w-md mx-auto">
              I typically respond within <span className="font-semibold not-italic text-accent-warm">24 to 48 hours</span>. Looking forward to hearing from you!
            </p>
          </motion.div>
        </section>
      </main>
  );
};

export default Contact;
