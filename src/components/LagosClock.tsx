import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-US", { timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });

const LagosClock = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div>
      <p className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-warm opacity-60 motion-reduce:animate-none" />
          <span className="relative h-2 w-2 rounded-full bg-warm" />
        </span>
        Lagos, Nigeria
      </p>
      <p className="mt-3 font-serif text-4xl font-semibold tabular-nums text-foreground sm:text-5xl">
        <time dateTime={now.toISOString()}>{format.format(now)}</time>
      </p>
      <p className="mt-1 font-sans text-sm text-muted-foreground">(WAT, UTC+1)</p>
      <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-muted-foreground">
        Available to work across GMT, WAT, CET, EET, CAT, EAT, EST and PST time zones, with flexible working hours for global collaboration.
      </p>
    </div>
  );
};

export default LagosClock;
