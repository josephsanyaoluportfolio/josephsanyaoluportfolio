import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, PenTool, Search, Zap } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export type Skill = "research" | "design" | "automate";

const skills = {
  research: {
    label: "Research", icon: Search, color: "#6b7a1e", title: "Research methodology",
    steps: [["Start with the idea", "What problem, for whom"], ["Search and compare", "Similar products, reviews"], ["Ask questions", "Users and people close to them"], ["Brainstorm", "Write it all, then group it"], ["Find the pattern", "What keeps coming up"], ["Decide", "What to solve first"]],
  },
  design: {
    label: "Design", icon: PenTool, color: "#5b45a8", title: "My design process",
    steps: [["Define", "The problem, the goal and the users"], ["Map the flow", "IA, user flows, user journey and mapping"], ["Sketch / wireframe", "Quick rough layouts on paper or Figma"], ["Design and prototype", "Brand, design system, components, UI, clicks"], ["Test and hand over", "Fix, then build"], ["Track and record", "In some cases: manual QA, GA4, heatmaps"]],
  },
  automate: {
    label: "Automate", icon: Zap, color: "#b4541b", title: "Automation workflow",
    steps: [["Spot the repeat", "A task done again and again"], ["Map it", "Trigger, steps, result"], ["Build the workflow", "For example in n8n"], ["Connect", "Data, AI and messages"], ["Plan for failure", "And when a person steps in"], ["Test and adjust", "Run it, watch it, improve"]],
  },
} as const;

/** One screen per skill, and every way out leads to the work where it is used. */
const ProcessModal = ({ skill, onDone }: { skill: Skill | null; onDone: () => void }) => {
  const navigate = useNavigate();
  const still = useReducedMotion();
  const [current, setCurrent] = useState<Skill>("research");
  useEffect(() => {
    if (skill) setCurrent(skill);
  }, [skill]);

  const toWork = () => {
    onDone();
    navigate("/work");
  };
  const { title, steps, color } = skills[current];

  return (
    <Dialog open={!!skill} onOpenChange={(open) => !open && toWork()}>
      <DialogContent className="max-h-[96dvh] w-[calc(100%-1.5rem)] max-w-lg gap-3 overflow-y-auto rounded-3xl p-4 sm:gap-4 sm:p-6 lg:max-w-[60rem]">
        <div role="group" aria-label="My process" className="mr-7 flex gap-1 sm:gap-1.5">
          {(Object.keys(skills) as Skill[]).map((key) => {
            const Icon = skills[key].icon;
            const on = key === current;
            return (
              <button key={key} type="button" aria-pressed={on} onClick={() => setCurrent(key)} className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 sm:px-3 font-sans text-xs font-medium transition-colors ${on ? "border-transparent text-white" : "border-border text-muted-foreground"}`} style={on ? { background: skills[key].color } : undefined}>
                <Icon size={13} className="hidden min-[380px]:block" /> {skills[key].label}
              </button>
            );
          })}
        </div>
        <DialogTitle className="font-serif text-2xl font-semibold">{title}</DialogTitle>
        <DialogDescription className="sr-only">Six steps, in order.</DialogDescription>
        <ol key={current} className="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-6">
          {steps.map(([name, note], i) => (
            <motion.li key={name} className="relative pb-3.5 last:pb-0 lg:pb-6 lg:[&:nth-child(4)]:order-6 lg:[&:nth-child(5)]:order-5 lg:[&:nth-child(6)]:order-4 lg:[&:nth-child(n+4)]:pb-0 [@media(max-height:480px)]:pb-3.5" initial={still ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, duration: 0.25 }}>
              <div className="flex h-full items-center gap-2.5 rounded-xl border border-border bg-card px-3 py-2 lg:flex-col lg:items-start lg:gap-1 lg:py-3">
                <span className="font-mono text-[10px] font-semibold" style={{ color }}>{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className="block whitespace-nowrap font-sans text-[13px] font-semibold leading-tight text-foreground">{name}</span>
                  <span className="block whitespace-nowrap font-sans text-[clamp(9.5px,3.05vw,12px)] leading-snug text-muted-foreground [@media(max-height:480px)]:hidden">{note}</span>
                </span>
              </div>
              {i < steps.length - 1 && (
                // down on phones; on wider screens the path runs right, turns down, then runs back left
                <svg aria-hidden="true" viewBox="0 0 14 14" width="14" height="14" style={{ color }} className={`absolute bottom-0 left-6 lg:bottom-auto ${i === 2 ? "lg:bottom-1 lg:left-auto lg:right-1/2" : i < 2 ? "lg:left-auto lg:-right-[19px] lg:top-1/2 lg:-translate-y-full lg:-rotate-90" : "lg:-left-[19px] lg:top-1/2 lg:-translate-y-1/2 lg:rotate-90"}`}>
                  <motion.path d="M7 1 V12 M3 8.5 L7 12.5 L11 8.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" initial={still ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: i * 0.08 + 0.15, duration: 0.25 }} />
                </svg>
              )}
            </motion.li>
          ))}
        </ol>
        <button type="button" onClick={toWork} autoFocus className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-3 font-sans text-[13px] sm:px-6 sm:text-sm font-medium text-primary-foreground">
          See where this is implemented <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </button>
      </DialogContent>
    </Dialog>
  );
};

export default ProcessModal;
