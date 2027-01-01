import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, Quote } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import { voices, type Voice } from "@/data/voices";

const VoiceCard = ({ voice, index }: { voice: Voice; index: number }) => {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(false);
  const long = (voice.quote?.length ?? 0) > 220;

  const play = () => {
    // One voice at a time
    document.querySelectorAll<HTMLVideoElement>("video[data-voice]").forEach((v) => v !== video.current && v.pause());
    void video.current?.play();
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-shadow duration-300 hover:shadow-xl"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-foreground">
        {voice.video ? (
          <>
            <video
              ref={video}
              data-voice
              src={voice.video}
              poster={voice.poster}
              preload="none"
              playsInline
              controls={playing}
              onPlay={() => setPlaying(true)}
              onEnded={() => setPlaying(false)}
              className={`h-full w-full ${playing ? "object-contain" : "object-cover"}`}
            />
            {!playing && (
              <button type="button" onClick={play} aria-label={`Play ${voice.name}'s recommendation`} className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors hover:bg-black/25">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-background/90 text-foreground shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <Play size={22} className="ml-1" />
                </span>
              </button>
            )}
          </>
        ) : (
          <img src={voice.photo} alt={voice.name} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {voice.quote && (
          <div className="mb-5">
            <Quote size={16} className="mb-2 text-warm" />
            <p className={`font-sans text-sm leading-relaxed text-foreground ${!open && long ? "line-clamp-5" : ""}`}>{voice.quote}</p>
            {long && (
              <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="mt-2 font-sans text-xs font-semibold text-muted-foreground underline underline-offset-4 hover:text-foreground">
                {open ? "Show less" : "Read all"}
              </button>
            )}
            {voice.video && <span className="mt-1 block font-sans text-[11px] text-muted-foreground">Transcript of the video</span>}
          </div>
        )}
        <div className="mt-auto">
          {voice.profile ? (
            <a href={voice.profile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-serif text-lg font-semibold text-foreground underline-offset-4 transition-colors hover:text-link hover:underline">
              {voice.name} <ArrowUpRight size={15} className="text-warm" />
            </a>
          ) : (
            <p className="font-serif text-lg font-semibold text-foreground">{voice.name}</p>
          )}
          <p className="mt-1 font-sans text-xs leading-relaxed text-muted-foreground">{voice.role}</p>
          {voice.together && <p className="mt-2 inline-block rounded-full border border-border px-2.5 py-1 font-sans text-[11px] text-muted-foreground">Worked together: {voice.together}</p>}
        </div>
      </div>
    </motion.article>
  );
};

const VoicesOfTrust = () => (
  <section id="voices" className="border-t border-border">
    <div className="mx-auto max-w-6xl px-6 py-14">
      <SectionLabel>Vowch recommendations</SectionLabel>
      <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground md:text-4xl">Voices of Trust</h2>
      <p className="mb-10 mt-3 max-w-xl font-sans text-muted-foreground">Feedback from people I've worked with and for.</p>
      <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {voices.map((voice, i) => <VoiceCard key={voice.name} voice={voice} index={i} />)}
      </div>
    </div>
  </section>
);

export default VoicesOfTrust;
