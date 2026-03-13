import SectionLabel from "@/components/SectionLabel";

const Contact = () => {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20">
      <SectionLabel>Contact</SectionLabel>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mt-3 mb-6">
        Get in Touch
      </h1>
      <p className="text-lg text-muted-foreground font-sans leading-relaxed max-w-2xl mb-12">
        I'm always open to discussing product design work or collaboration opportunities. Reach out and let's create something great together.
      </p>
      <div className="space-y-4 font-sans">
        <a href="mailto:hello@josephsanyaolu.com" className="block text-foreground hover:text-muted-foreground transition-colors">
          hello@josephsanyaolu.com
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="block text-foreground hover:text-muted-foreground transition-colors">
          LinkedIn
        </a>
      </div>
    </main>
  );
};

export default Contact;
