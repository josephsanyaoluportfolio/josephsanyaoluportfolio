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

  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    v.muted = true;
    const tryPlay = () => {
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) tryPlay();
          else v.pause();
        });
      },
      { threshold: 0.2 }
    );

    io.observe(v);
    // Attempt an immediate play in case it's already on screen.
    tryPlay();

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
      // @ts-expect-error - non-standard iOS attribute
      webkit-playsinline="true"
      className={className}
    />
  );
};

export default AutoPlayVideo;
