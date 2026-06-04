import { useEffect, useRef } from "react";

interface AutoPlayVideoProps {
  src: string;
  poster?: string;
  className?: string;
}

/**
 * A muted, looping preview video that reliably autoplays once it scrolls into
 * view. Mobile browsers block autoplay unless the element is muted + playsInline
 * and we call play() explicitly, so we drive it with an IntersectionObserver.
 */
const AutoPlayVideo = ({ src, poster, className }: AutoPlayVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);

  const playPreview = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  };

  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) playPreview();
          else v.pause();
        });
      },
      { threshold: 0.2 }
    );

    io.observe(v);
    // Attempt an immediate play in case it's already on screen.
    playPreview();

    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      controls={false}
      disableRemotePlayback
      onCanPlay={playPreview}
      onLoadedData={playPreview}
      className={className}
    />
  );
};

export default AutoPlayVideo;
