import LiveWorkCard from "@/components/LiveWorkCard";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { additionalWork } from "@/data/projects";

const MoreWorkSection = () => {
  // The home page previews two; the Work page lists all of them
  const homeWork = ["yelen-live", "motobills"].flatMap((slug) => additionalWork.filter((w) => w.slug === slug));

  return (
    <section className="bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <SectionLabel>Additional Work</SectionLabel>
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mt-3 mb-12">
          More Product Work
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {homeWork.map((work, i) => <LiveWorkCard key={work.slug} work={work} index={i} />)}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent hover:gap-3 transition-all font-sans"
          >
            See More Work <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MoreWorkSection;
