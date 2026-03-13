import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Download, ArrowRight } from "lucide-react";

const ConnectSection = () => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24 text-center">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground font-sans">
        Let's Connect
      </span>
      <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground mt-4 mb-4">
        Have a project in mind?
      </h2>
      <p className="text-muted-foreground font-sans mb-10 max-w-md mx-auto">
        I'm always open to discussing product design work or collaboration opportunities.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button asChild size="lg" className="gap-2">
          <Link to="/contact">
            Get in Touch <ArrowRight size={16} />
          </Link>
        </Button>
        <Button variant="outline" size="lg" className="gap-2" asChild>
          <a href="/resume.pdf" download>
            <Download size={16} />
            Download Resume
          </a>
        </Button>
      </div>
    </section>
  );
};

export default ConnectSection;
