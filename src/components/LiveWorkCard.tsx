import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { AdditionalWork } from "@/data/projects";
import { workMetrics } from "@/data/metrics";
import ywb from "@/assets/live/ywb.webp";
import closer from "@/assets/live/closer.webp";
import motobills from "@/assets/live/motobills.webp";
import yelen from "@/assets/live/yelen.webp";

// Which part of each screenshot to show
const art: Record<string, { src: string; position: string }> = {
  "ywb-halal": { src: ywb, position: "50% 56%" },
  "closer-fitness": { src: closer, position: "50% 30%" },
  motobills: { src: motobills, position: "50% 32%" },
  "yelen-live": { src: yelen, position: "50% 12%" },
};

const fade = "linear-gradient(to bottom, #000 45%, rgba(0,0,0,0.55) 68%, transparent 93%)";

/** A live product: its own screen fades into the card, and the whole card opens the website. */
const LiveWorkCard = ({ work, index }: { work: AdditionalWork; index: number }) => {
  const image = art[work.slug];
  const metrics = workMetrics[work.slug];
  return (
    <motion.a
      href={work.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit the live ${work.title} website`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 2) * 0.08 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow duration-300 hover:border-accent/30 hover:shadow-xl"
    >
      {image && (
        <div className="relative h-64 w-full overflow-hidden sm:h-72" style={{ maskImage: fade, WebkitMaskImage: fade }}>
          <img
            src={image.src}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            style={{ objectPosition: image.position }}
          />
        </div>
      )}
      <div className="relative -mt-10 flex flex-1 flex-col p-6">
        <Badge variant="secondary" className="mb-3 w-fit rounded-full font-sans text-xs shadow-sm">{work.category}</Badge>
        <h3 className="mb-2 font-serif text-2xl font-semibold text-card-foreground">{work.title}</h3>
        <p className="mb-4 font-sans text-sm leading-relaxed text-muted-foreground">{work.description}</p>
        {metrics && (
          <dl className="mb-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4">
            {metrics.map((m) => (
              <div key={m.label}>
                <dt className="font-serif text-xl font-semibold text-foreground">{m.value}</dt>
                <dd className="font-sans text-xs leading-snug text-muted-foreground">{m.label}</dd>
              </div>
            ))}
          </dl>
        )}
        <span className="mt-auto inline-flex items-center gap-1 font-sans text-sm font-medium text-foreground transition-all group-hover:gap-2 group-hover:text-accent">
          Visit live site <ExternalLink size={14} />
        </span>
      </div>
    </motion.a>
  );
};

export default LiveWorkCard;
