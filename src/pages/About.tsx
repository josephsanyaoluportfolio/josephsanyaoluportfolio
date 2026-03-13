import SectionLabel from "@/components/SectionLabel";
import { Badge } from "@/components/ui/badge";

const About = () => {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20">
      <SectionLabel>About</SectionLabel>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mt-3 mb-6">
        About Me
      </h1>
      <p className="text-lg text-muted-foreground font-sans leading-relaxed max-w-2xl mb-12">
        I'm Joseph Sanyaolu, a product designer passionate about creating meaningful digital experiences. More details coming soon.
      </p>

      <div className="flex flex-wrap gap-2">
        {["Product Strategy", "User Research", "Interaction Design", "Design Systems", "Prototyping", "Usability Testing"].map(skill => (
          <Badge key={skill} variant="secondary" className="font-sans text-xs px-3 py-1">{skill}</Badge>
        ))}
      </div>
    </main>
  );
};

export default About;
