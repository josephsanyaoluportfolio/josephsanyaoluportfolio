import { Download, ExternalLink } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { RESUME_DOWNLOAD, RESUME_VIEW } from "@/data/links";

// Pictures of the resume pages, so the preview shows on every device
const files = import.meta.glob("@/assets/resume/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const PAGES = Object.keys(files).sort().map((key) => files[key]);

/** Opens the resume on top of the page, with a download to the visitor's device. */
const ResumeButton = ({ label = "Download Resume", trigger, ...props }: ButtonProps & { label?: string; trigger?: React.ReactNode }) => (
  <Dialog>
    <DialogTrigger asChild>
      {trigger ?? (
        <Button variant="outline" size="lg" {...props}>
          <Download size={16} />
          {label}
        </Button>
      )}
    </DialogTrigger>
    <DialogContent className="flex h-[88svh] w-[94vw] max-w-3xl flex-col gap-3 rounded-2xl p-4 sm:p-5">
      <DialogTitle className="font-serif text-xl">Joseph Sanyaolu · Resume</DialogTitle>
      <DialogDescription className="sr-only">Preview the resume or download it to your device.</DialogDescription>
      <div className="min-h-0 w-full flex-1 space-y-3 overflow-y-auto overscroll-contain rounded-xl border border-border bg-muted p-2 sm:p-3">
        {PAGES.map((src, i) => (
          <img key={src} src={src} alt={`Resume of Joseph Sanyaolu, page ${i + 1} of ${PAGES.length}`} width={1075} height={1521} loading={i ? "lazy" : "eager"} className="h-auto w-full rounded-lg bg-white shadow-sm" />
        ))}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
        <Button variant="outline" asChild className="gap-2">
          <a href={RESUME_VIEW} target="_blank" rel="noopener noreferrer"><ExternalLink size={15} /> Open in new tab</a>
        </Button>
        <Button asChild className="gap-2">
          <a href={RESUME_DOWNLOAD} rel="noopener noreferrer"><Download size={15} /> Download</a>
        </Button>
      </div>
    </DialogContent>
  </Dialog>
);

export default ResumeButton;
