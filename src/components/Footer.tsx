const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <a href="https://www.linkedin.com/in/josephsanyaolu22" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-accent transition-colors font-sans">LinkedIn</a>
          <button onClick={() => window.open('https://www.behance.net/Josephsanyaolu_', '_blank')} className="text-sm text-muted-foreground hover:text-accent transition-colors font-sans">Behance</button>
          <a href="https://github.com/dashboard" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-accent transition-colors font-sans">GitHub</a>
        </div>
        <p className="text-xs text-muted-foreground font-sans">© {new Date().getFullYear()} Joseph Sanyaolu. Designed and built with care.</p>
      </div>
    </footer>
  );
};

export default Footer;
