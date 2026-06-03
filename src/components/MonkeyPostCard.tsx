import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import VideoLightbox from "./VideoLightbox";
import { monkeyPostVideos } from "@/data/prototypeVideos";

const paragraphs = [
  "The challenge was managing local 5-7 a-side football matches fairly and efficiently. Players were often selected based on preference rather than randomization, there was confusion about which team should play next, and match results were difficult to track over time.",
  "To solve this, I conceptualized and built Monkey Post PWA, a free community web app that randomly assigns players without bias, manages match timing with vibration alerts, tracks goals and winning teams, and saves daily leaderboard progress. The app also removes uncertainty around team rotations by clearly determining who plays next, even when multiple teams are waiting.",
  "I used some development tools that includes; Vscode, Claude and Codex. I owned the product vision, defined the requirements, structured the process, guided development, tested the experience, and delivered a solution that solves real problems for the local football community.",
];

const MonkeyPostCard = () => {
  const [open, setOpen] = useState(false);
  const banner = monkeyPostVideos[0];

  return (
    <section className="max-w-6xl mx-auto px-6 pt-2 pb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <motion.button
          type="button"
          onClick={() => setOpen(true)}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
          className="group block h-full text-left rounded-lg border border-border bg-card overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-accent/30 md:col-span-2"
        >
          <div className="relative aspect-[16/9] md:aspect-[2/1] bg-black flex items-center justify-center overflow-hidden">
            <video
              src={banner.preview}
              poster={banner.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="w-14 h-14 rounded-full bg-black/45 text-white flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                <Play size={24} className="ml-1" />
              </span>
            </span>
            <span className="absolute top-3 left-3 rounded-full bg-black/55 text-white px-3 py-1 text-[11px] font-sans backdrop-blur-sm">
              Video prototype
            </span>
          </div>
          <div className="p-6">
            <Badge variant="secondary" className="mb-3 font-sans text-xs rounded-full">
              AI Engineering
            </Badge>
            <h3 className="font-serif text-xl font-semibold text-card-foreground mb-3 group-hover:text-accent transition-colors">
              Monkey Post PWA
            </h3>
            <div className="space-y-3 mb-4">
              {paragraphs.map((p, i) => (
                <p key={i} className="text-sm text-muted-foreground font-sans leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-accent group-hover:gap-2 transition-all font-sans">
              View prototype <ArrowRight size={14} />
            </span>
          </div>
        </motion.button>
      </div>

      <VideoLightbox open={open} items={monkeyPostVideos} onClose={() => setOpen(false)} />
    </section>
  );
};

export default MonkeyPostCard;
