import { ArrowDown, ArrowRight } from "lucide-react";
import { Rise } from "@/components/CaseSections";

/** A journey as numbered steps: a wrapped grid that reads left to right, top to bottom. */
export const Flow = ({ title, steps, note }: { title: string; steps: string[]; note?: string }) => (
  <div className="rounded-2xl border border-border bg-card p-5 md:p-6">
    <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{title}</h3>
    <ol className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
      {steps.map((step, i) => (
        <li key={step} className="flex items-start gap-2.5 rounded-xl border border-border bg-background px-3 py-2.5">
          <span className="pt-0.5 font-mono text-[10px] font-semibold text-warm">{String(i + 1).padStart(2, "0")}</span>
          <span className="font-sans text-[13px] leading-snug text-foreground">{step}</span>
        </li>
      ))}
    </ol>
    {note && <p className="mt-3 font-sans text-[13px] leading-relaxed text-muted-foreground">{note}</p>}
  </div>
);

const Box = ({ title, text, tone = "" }: { title: string; text: string; tone?: string }) => (
  <div className={`flex-1 rounded-2xl border border-border p-4 text-center ${tone || "bg-card"}`}>
    <p className="font-serif text-base font-semibold text-foreground">{title}</p>
    <p className="mt-1 font-sans text-xs leading-snug text-muted-foreground">{text}</p>
  </div>
);

const Link = ({ label }: { label: string }) => (
  <div className="flex items-center justify-center gap-1 font-sans text-[10px] text-muted-foreground md:w-16 md:flex-col">
    <ArrowRight size={16} className="hidden md:block" />
    <ArrowDown size={16} className="md:hidden" />
    {label}
  </div>
);

export const Architecture = () => (
  <Rise>
    <div className="flex flex-col gap-2 md:flex-row md:items-stretch">
      <Box title="Web app" text="Patient chat and receptionist dashboard, with a side-by-side view" />
      <Link label="events" />
      <Box title="n8n" text="Webhooks, validation, routing and escalation" tone="border-dashed bg-card" />
      <Link label="calls to" />
      <div className="flex flex-1 flex-col gap-2">
        <Box title="OpenAI model" text="Drafts the reply in a structured format" />
        <Box title="Supabase" text="Conversations, patients, clinic knowledge, handoffs" />
        <Box title="Gmail" text="Tells reception about a handoff" />
      </div>
    </div>
    <p className="mt-3 font-sans text-[13px] leading-relaxed text-muted-foreground">
      The dashed box is the automation layer as designed in n8n. It is shown here as a demonstrated workflow, not as a claim that every live message runs through it.
    </p>
  </Rise>
);
