import { useState } from "react";
import ImageLightbox from "@/components/ImageLightbox";

export interface Screen {
  src: string;
  alt: string;
  step: string;
  caption: string;
  /** Colour behind the status bar, matched to the top of the screen */
  top: string;
  dark?: boolean;
}

/** A screen inside a drawn handset; tap to view it larger. */
const PhoneFrame = ({ screen }: { screen: Screen }) => {
  const [open, setOpen] = useState(false);
  return (
    <figure className="mx-auto w-full max-w-[17rem]">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge: ${screen.step}`}
        className="relative block w-full rounded-[2.4rem] border border-black/60 bg-[#16181d] p-[7px] shadow-xl transition-transform duration-300 hover:-translate-y-1.5"
      >
        <span aria-hidden className="absolute -right-[3px] top-24 h-14 w-[3px] rounded-r bg-[#2a2d33]" />
        <span aria-hidden className="absolute -left-[3px] top-20 h-8 w-[3px] rounded-l bg-[#2a2d33]" />
        <span aria-hidden className="absolute -left-[3px] top-32 h-8 w-[3px] rounded-l bg-[#2a2d33]" />
        <span className="block overflow-hidden rounded-[2rem]">
          <span className="flex h-7 items-center justify-between px-5" style={{ background: screen.top }}>
            <span className={`font-sans text-[10px] font-semibold ${screen.dark ? "text-white" : "text-[#16181d]"}`}>9:41</span>
            <span className="h-[15px] w-[34%] rounded-full bg-black" />
            <span className={`h-2 w-4 rounded-[2px] border ${screen.dark ? "border-white/80 bg-white/80" : "border-[#16181d] bg-[#16181d]"}`} />
          </span>
          <img src={screen.src} alt={screen.alt} loading="lazy" className="block aspect-[720/1248] w-full object-cover object-top" />
          <span className="flex h-4 items-center justify-center" style={{ background: screen.dark ? "#1c3256" : "#ffffff" }}>
            <span className={`h-1 w-1/3 rounded-full ${screen.dark ? "bg-white/70" : "bg-[#16181d]/70"}`} />
          </span>
        </span>
      </button>
      <figcaption className="mt-4 text-center">
        <span className="block font-serif text-base font-semibold text-foreground">{screen.step}</span>
        <span className="mt-1 block font-sans text-[13px] leading-relaxed text-muted-foreground">{screen.caption}</span>
      </figcaption>
      <ImageLightbox isOpen={open} onClose={() => setOpen(false)} label={screen.step}>
        <img src={screen.src} alt={screen.alt} className="mx-auto h-auto max-h-[85vh] w-auto max-w-full object-contain" />
      </ImageLightbox>
    </figure>
  );
};

export default PhoneFrame;
