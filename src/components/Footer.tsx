import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div>
            <h3 className="font-serif text-lg font-semibold text-foreground">Joseph Sanyaolu</h3>
            <p className="text-sm text-muted-foreground mt-1">Product Designer</p>
          </div>

          <div className="flex gap-8">
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-muted-foreground hover:text-[hsl(220,80%,55%)] transition-colors">Home</Link>
              <Link to="/work" className="text-sm text-muted-foreground hover:text-[hsl(220,80%,55%)] transition-colors">Work</Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-[hsl(220,80%,55%)] transition-colors">About</Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-[hsl(220,80%,55%)] transition-colors">Contact</Link>
            </div>

            <div className="flex flex-col gap-2">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-[hsl(220,80%,55%)] transition-colors">LinkedIn</a>
              <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-[hsl(220,80%,55%)] transition-colors">Behance</a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-[hsl(220,80%,55%)] transition-colors">GitHub</a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Joseph Sanyaolu. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
