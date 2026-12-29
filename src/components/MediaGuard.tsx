import { useEffect } from "react";

/** One video at a time, and none keeps playing off screen or in a hidden tab. Silent looping previews are left alone. */
const MediaGuard = () => {
  useEffect(() => {
    const managed = () => Array.from(document.querySelectorAll("video")).filter((v) => !v.autoplay);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!document.fullscreenElement && e.intersectionRatio < 0.35) (e.target as HTMLVideoElement).pause();
      }),
      { threshold: [0, 0.35] },
    );
    const onPlay = (event: Event) => {
      const video = event.target;
      if (!(video instanceof HTMLVideoElement) || video.autoplay) return;
      managed().forEach((v) => v !== video && v.pause());
      observer.unobserve(video);
      observer.observe(video);
    };
    const onHidden = () => document.hidden && managed().forEach((v) => v.pause());
    document.addEventListener("play", onPlay, true);
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      observer.disconnect();
      document.removeEventListener("play", onPlay, true);
      document.removeEventListener("visibilitychange", onHidden);
    };
  }, []);
  return null;
};

export default MediaGuard;
