import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export const Rise = ({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "0px 0px -80px 0px" }}
    transition={{ duration: 0.55, delay, ease }}
  >
    {children}
  </motion.div>
);

export const Section = ({ id, icon: Icon, title, index, children }: {
  id: string; icon: LucideIcon; title: string; index: number; children: React.ReactNode;
}) => (
  <section id={id} className="group/section py-10 md:py-14">
    <Rise className="mb-6 flex items-center gap-3">
      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-border bg-card text-foreground/70 transition-transform duration-300 group-hover/section:-rotate-6">
        <Icon size={18} strokeWidth={1.6} />
      </span>
      <div>
        <span className="block font-mono text-[10px] font-semibold text-warm">{String(index).padStart(2, "0")}</span>
        <h2 className="font-serif text-2xl font-semibold leading-tight text-foreground md:text-3xl">{title}</h2>
      </div>
    </Rise>
    <Rise delay={0.08}>{children}</Rise>
  </section>
);

export const Paragraphs = ({ items, lead }: { items: string[]; lead?: boolean }) => (
  <div className="space-y-4">
    {items.map((p, i) => (
      <p
        key={i}
        className={`font-sans leading-relaxed ${lead && i === 0 ? "text-lg text-foreground md:text-xl" : "text-base text-muted-foreground"}`}
      >
        {p}
      </p>
    ))}
  </div>
);

/** White panels that lift on hover, for short standalone statements. */
export const Tiles = ({ items }: { items: string[] }) => (
  <ul className="grid gap-3 sm:grid-cols-2">
    {items.map((item, i) => (
      <motion.li
        key={item}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`rounded-2xl border border-border bg-card p-5 transition-shadow duration-300 hover:shadow-lg ${
          items.length % 2 && i === items.length - 1 ? "sm:col-span-2" : ""
        }`}
      >
        <span className="font-serif text-sm italic text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
        <p className="mt-2 font-sans text-[15px] leading-relaxed text-foreground">{item}</p>
      </motion.li>
    ))}
  </ul>
);

/** Ruled rows that nudge on hover, for ordered choices. */
export const Rows = ({ items, marker, notes }: { items: string[]; marker?: "number" | "ring"; notes?: string[] }) => (
  <ul className="border-t border-border">
    {items.map((item, i) => (
      <li key={item} className="group/row flex items-start gap-4 border-b border-border py-4 transition-all duration-300 hover:pl-2">
        {marker === "ring" ? (
          <span className="mt-1.5 h-3 w-3 flex-shrink-0 rounded-full border border-dashed border-foreground/50 transition-transform duration-500 group-hover/row:rotate-180" />
        ) : (
          <span className="w-6 flex-shrink-0 pt-0.5 font-mono text-xs text-muted-foreground group-hover/row:text-warm">
            {String(i + 1).padStart(2, "0")}
          </span>
        )}
        <span className="font-sans text-[15px] leading-relaxed text-foreground">
          {item}
          {notes?.[i] && <span className="mt-1 block text-sm text-muted-foreground">{notes[i]}</span>}
        </span>
      </li>
    ))}
  </ul>
);
