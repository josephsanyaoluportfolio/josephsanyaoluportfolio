import { Download, ExternalLink } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { RESUME_DOWNLOAD, RESUME_PREVIEW, RESUME_VIEW } from "@/data/links";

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
      <iframe src={RESUME_PREVIEW} title="Resume preview" className="min-h-0 w-full flex-1 rounded-xl border border-border bg-muted" />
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
