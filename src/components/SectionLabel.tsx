const SectionLabel = ({ children }: { children: React.ReactNode }) => {
  return (
    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground font-sans">
      {children}
    </span>
  );
};

export default SectionLabel;
