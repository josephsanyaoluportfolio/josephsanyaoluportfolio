import { motion } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";

const WorkingWithMe = () => (
  <section className="border-t border-border bg-card">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="mx-auto grid max-w-6xl gap-10 px-6 py-14 lg:grid-cols-[1.3fr_1fr]"
    >
      <div>
        <SectionLabel>Collaboration</SectionLabel>
        <h2 className="mb-6 mt-3 font-serif text-3xl font-semibold text-foreground md:text-4xl">What it's like to work with me</h2>
        <p className="mb-4 font-sans leading-loose text-muted-foreground">I bring curiosity, ownership and a strong sense of responsibility to every collaboration. I enjoy exchanging ideas, challenging assumptions and finding thoughtful solutions to complex problems.</p>
        <p className="font-sans leading-loose text-muted-foreground">I'm hands-on, collaborative and intentional about quality. I value open communication, independent thinking and people who take ownership of their work. I believe the best results come from mutual respect, constructive feedback and a shared commitment to getting things right.</p>
      </div>
      <div className="self-center rounded-3xl border border-border bg-background p-7 transition-shadow duration-300 hover:shadow-lg">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-warm">What people can expect</p>
        <p className="mt-4 font-serif text-xl leading-relaxed text-foreground md:text-2xl">A thoughtful collaborator, an open mind, honest communication and someone who cares about both the process and the outcome.</p>
      </div>
    </motion.div>
  </section>
);

export default WorkingWithMe;
