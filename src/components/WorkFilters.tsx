import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Lock, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import LiveWorkCard from "@/components/LiveWorkCard";
import VideoLightbox from "@/components/VideoLightbox";
import { getAllProjects, additionalWork } from "@/data/projects";
import { categories, projectCategories, previews, type CategoryId, type Preview } from "@/data/portfolio";
import { monkeyPostVideos } from "@/data/prototypeVideos";

const labelOf = (id: CategoryId) => categories.find((c) => c.id === id)!.label;

/** Category chips. They wrap onto new lines, so nothing ever scrolls sideways. */
export const CategoryChips = ({ active, onChoose }: { active: string; onChoose: (id: string) => void }) => (
  <div role="group" aria-label="Filter projects by category" className="mb-12 flex flex-wrap gap-2">
    {categories.map((c) => {
      const on = c.id === active;
      return (
        <button
          key={c.id}
          type="button"
          aria-pressed={on}
          onClick={() => onChoose(c.id)}
          className={`rounded-full border px-3.5 py-2 font-sans text-xs transition-colors ${
            on ? "border-foreground bg-foreground font-semibold text-background" : "border-border bg-card/70 text-muted-foreground hover:border-foreground/40 hover:text-link"
          }`}
        >
          {c.label}
        </button>
      );
    })}
  </div>
);

const Status = ({ status }: { status: Preview["status"] }) => {
  const locked = status === "NDA Protected";
  const tone = status === "Launching Soon" ? "bg-[#0b7a75]" : status === "Coming Soon" || status === "Mobile App coming soon" ? "bg-warm" : "bg-muted-foreground";
  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 font-sans text-[11px] font-semibold text-foreground">
      {locked ? (
        <Lock size={11} />
      ) : (
        <span className="relative flex h-2 w-2">
          <span className={`absolute inset-0 rounded-full opacity-60 motion-safe:animate-ping ${tone}`} />
          <span className={`relative h-2 w-2 rounded-full ${tone}`} />
        </span>
      )}
      {status}
    </span>
  );
};

const card = "group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl";
const more = "mt-auto inline-flex items-center gap-1 font-sans text-sm font-medium text-foreground transition-all group-hover:gap-2 group-hover:text-link";

const PreviewCard = ({ preview, onOpen }: { preview: Preview; onOpen: () => void }) => {
  const body = (
    <span className="flex flex-1 flex-col gap-3 p-6">
      <Status status={preview.status} />
      <span className="font-serif text-2xl font-semibold text-card-foreground">{preview.title}</span>
      <span className="font-sans text-xs text-muted-foreground">{preview.categories.map(labelOf).join(" · ")}</span>
      <span className="font-sans text-sm leading-relaxed text-muted-foreground">{preview.overview}</span>
      {preview.site && (
        <span className="block border-t border-border pt-3">
          <span className="block font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Key features</span>
          <span className="mt-2 flex flex-wrap gap-2">
            {preview.features.map((f) => <span key={f} className="rounded-full bg-secondary px-2.5 py-1 font-sans text-xs text-secondary-foreground">{f}</span>)}
          </span>
        </span>
      )}
      <span className={more}>{preview.site ? "View site" : "View preview"} <ArrowRight size={14} /></span>
    </span>
  );
  return preview.site ? (
    <a href={preview.site} target="_blank" rel="noopener noreferrer" className={card}>{body}</a>
  ) : (
    <button type="button" onClick={onOpen} className={card}>{body}</button>
  );
};

const PreviewDialog = ({ preview, onClose }: { preview: Preview | null; onClose: () => void }) => (
  <Dialog open={!!preview} onOpenChange={(open) => !open && onClose()}>
    <DialogContent className="max-h-[85svh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl">
      {preview && (
        <>
          <Status status={preview.status} />
          <DialogTitle className="font-serif text-3xl font-semibold">{preview.title}</DialogTitle>
          <div className="flex flex-wrap gap-2">
            {preview.categories.map((c) => <Badge key={c} variant="secondary" className="rounded-full font-sans text-xs">{labelOf(c)}</Badge>)}
          </div>
          <DialogDescription className="font-sans text-[15px] leading-relaxed text-foreground">{preview.overview}</DialogDescription>
          <div className="border-t border-border pt-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Key features</h3>
            {preview.features.length ? (
              <ul className="mt-2 space-y-1.5">
                {preview.features.map((f) => <li key={f} className="font-sans text-sm text-foreground">{f}</li>)}
              </ul>
            ) : (
              <p className="mt-2 font-sans text-sm text-muted-foreground">Not shared yet.</p>
            )}
          </div>
        </>
      )}
    </DialogContent>
  </Dialog>
);

export const PipelineGrid = ({ items = previews }: { items?: Preview[] }) => {
  const [open, setOpen] = useState<Preview | null>(null);
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => <PreviewCard key={p.slug} preview={p} onOpen={() => setOpen(p)} />)}
      </div>
      <PreviewDialog preview={open} onClose={() => setOpen(null)} />
    </>
  );
};

/** Everything filed under one category: case studies, live sites, builds and previews. */
export const CategoryResults = ({ category, covers }: { category: CategoryId; covers: Record<string, string> }) => {
  const [video, setVideo] = useState(false);
  const has = (slug: string) => projectCategories[slug]?.includes(category);
  const cases = getAllProjects().filter((p) => has(p.slug));
  const live = additionalWork.filter((w) => has(w.slug));
  const upcoming = previews.filter((p) => p.categories.includes(category));
  const total = cases.length + live.length + upcoming.length + (has("monkey-post") ? 1 : 0);

  return (
    <motion.div key={category} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="pb-16">
      <p className="mb-5 border-b border-border pb-3 font-sans text-xs text-muted-foreground" aria-live="polite">
        {total} {total === 1 ? "project" : "projects"} in {labelOf(category)}
      </p>
      {(cases.length > 0 || live.length > 0 || has("monkey-post")) && (
        <div className="grid gap-6 md:grid-cols-2">
          {cases.map((p) => (
            <Link key={p.slug} to={`/work/${p.slug}`} className={card}>
              <span className="block aspect-[16/10] overflow-hidden bg-muted">
                <img src={covers[p.slug]} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </span>
              <span className="flex flex-1 flex-col gap-3 p-6">
                <span className="font-serif text-2xl font-semibold text-card-foreground">{p.title}</span>
                <span className="font-sans text-sm leading-relaxed text-muted-foreground">{p.description}</span>
                <span className={more}>View Case Study <ArrowRight size={14} /></span>
              </span>
            </Link>
          ))}
          {has("monkey-post") && (
            <button type="button" onClick={() => setVideo(true)} className={card}>
              <span className="relative block aspect-[16/10] overflow-hidden bg-black">
                <img src={monkeyPostVideos[0].poster} alt="" className="h-full w-full object-cover" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/45 text-white"><Play size={24} className="ml-1" /></span>
                </span>
              </span>
              <span className="flex flex-1 flex-col gap-3 p-6">
                <span className="font-serif text-2xl font-semibold text-card-foreground">Monkey Post PWA</span>
                <span className="font-sans text-sm leading-relaxed text-muted-foreground">A community web app that picks football teams fairly, times matches, tracks goals and keeps daily leaderboards. Built with AI development tools.</span>
                <span className={more}>View prototype <ArrowRight size={14} /></span>
              </span>
            </button>
          )}
          {live.map((w, i) => <LiveWorkCard key={w.slug} work={w} index={i} />)}
        </div>
      )}
      {upcoming.length > 0 && <div className="mt-6"><PipelineGrid items={upcoming} /></div>}
      <VideoLightbox open={video} items={monkeyPostVideos} onClose={() => setVideo(false)} />
    </motion.div>
  );
};
