const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-accent transition-colors font-sans">LinkedIn</a>
          <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-accent transition-colors font-sans">Behance</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-accent transition-colors font-sans">GitHub</a>
        </div>
        <p className="text-xs text-muted-foreground font-sans">© {new Date().getFullYear()} Joseph Sanyaolu. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
