import { useEffect, useRef, useState, useCallback } from "react";
import { Play, Pause } from "lucide-react";

interface MobileVideoPlayerProps {
  src: string;
  poster?: string;
  active: boolean;
  onSwipe?: (dir: "next" | "prev") => void;
}

const formatTime = (t: number) => {
  if (!isFinite(t) || t < 0) t = 0;
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

const MobileVideoPlayer = ({ src, poster, active, onSwipe }: MobileVideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [show, setShow] = useState(true);
  const [scrubbing, setScrubbing] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>();
  const suppressClick = useRef(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  // Auto-play when this slide becomes active; pause + reset when it leaves.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (active) {
      v.muted = true;
      v.defaultMuted = true;
      const p = v.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => v.play().catch(() => {}));
      }
    } else {
      v.pause();
      v.currentTime = 0;
    }
  }, [active]);

  const scheduleHide = useCallback(() => {
    clearTimeout(hideTimer.current);
    if (videoRef.current && !videoRef.current.paused) {
      hideTimer.current = setTimeout(() => setShow(false), 2200);
    }
  }, []);

  const reveal = useCallback(() => {
    setShow(true);
    scheduleHide();
  }, [scheduleHide]);

  const toggle = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }, []);

  const onClickVideo = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (!playing) {
      toggle();
    } else if (!show) {
      reveal();
    } else {
      toggle();
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      suppressClick.current = true;
      setTimeout(() => (suppressClick.current = false), 350);
      onSwipe?.(dx < 0 ? "next" : "prev");
    }
  };

  const onSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v) return;
    const t = Number(e.target.value);
    v.currentTime = t;
    setCurrent(t);
  };

  const pct = duration ? (current / duration) * 100 : 0;

  return (
    <div
      className="relative flex items-center justify-center w-full h-full select-none"
      onMouseMove={() => playing && reveal()}
      onMouseLeave={() => playing && setShow(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="auto"
        onClick={onClickVideo}
        onPlay={() => {
          setPlaying(true);
          scheduleHide();
        }}
        onPause={() => {
          setPlaying(false);
          setShow(true);
          clearTimeout(hideTimer.current);
        }}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => !scrubbing && setCurrent(e.currentTarget.currentTime)}
        className="max-h-[min(78vh,calc(100dvh-10rem))] w-auto max-w-full object-contain rounded-xl shadow-2xl bg-black"
      />

      {/* Big center play / pause */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (!show && playing) reveal();
          else toggle();
        }}
        aria-label={playing ? "Pause" : "Play"}
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-black/45 text-white flex items-center justify-center backdrop-blur-sm transition-all duration-200 ${
          show ? "opacity-100 scale-100" : "opacity-0 scale-90 pointer-events-none"
        }`}
      >
        {playing ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
      </button>

      {/* Scrubber / countdown timeline */}
      <div
        className={`absolute bottom-3 left-1/2 -translate-x-1/2 w-[88%] max-w-md flex items-center gap-3 px-3 py-2 rounded-full bg-black/45 backdrop-blur-sm transition-opacity duration-200 ${
          show ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-[11px] font-sans text-white/90 tabular-nums w-9 text-right">{formatTime(current)}</span>
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.01}
          value={current}
          onChange={onSeek}
          onPointerDown={() => setScrubbing(true)}
          onPointerUp={() => setScrubbing(false)}
          aria-label="Seek"
          className="flex-1 h-1.5 appearance-none rounded-full cursor-pointer accent-white"
          style={{
            background: `linear-gradient(to right, #ffffff ${pct}%, rgba(255,255,255,0.3) ${pct}%)`,
          }}
        />
        <span className="text-[11px] font-sans text-white/70 tabular-nums w-9">{formatTime(duration)}</span>
      </div>
    </div>
  );
};

export default MobileVideoPlayer;
