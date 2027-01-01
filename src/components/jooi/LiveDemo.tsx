import { useEffect, useState } from "react";
import { Maximize2, Minimize2, MessageCircle, LayoutDashboard, Play, RotateCcw } from "lucide-react";
import cover from "@/assets/jooi/cover.webp";

// The hosted demo. Loaded only inside the frame below; never printed or linked.
const source = ["https://", "jooi-ai", ".vercel", ".app/"].join("");

/**
 * The working Jooi AI app, inside the case study. The frame is sandboxed without
 * pop-ups or top navigation, so it can't open a tab or move visitors off the page.
 */
const LiveDemo = () => {
  const [started, setStarted] = useState(false);
  const [large, setLarge] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    // Some preview hosts don't allow embedded apps: say so instead of showing a blank box
    const refused = (e: SecurityPolicyViolationEvent) => {
      if (e.blockedURI.includes("jooi-ai")) setBlocked(true);
    };
    document.addEventListener("securitypolicyviolation", refused);
    return () => document.removeEventListener("securitypolicyviolation", refused);
  }, []);

  useEffect(() => {
    if (!large) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.setAttribute("data-demo-full", "");
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setLarge(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = previous;
      document.documentElement.removeAttribute("data-demo-full");
      window.removeEventListener("keydown", esc);
    };
  }, [large]);

  const toolbar = "inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 font-sans text-xs font-medium text-foreground transition-colors hover:text-link";

  return (
    <div>
      <div
        className={
          large
            ? "fixed inset-0 z-[120] flex flex-col bg-background p-2 sm:p-4"
            : "flex flex-col rounded-3xl border border-border bg-card p-2 shadow-sm sm:p-3"
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-2 pt-1">
          <p className="flex items-center gap-2 font-sans text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-[#0b7a75]" />
            Demo clinic: Lumen Dental. Please use made-up details.
          </p>
          {started && !blocked && (
            <div className="flex gap-2">
              <button type="button" className={toolbar} onClick={() => setRun((n) => n + 1)}>
                <RotateCcw size={13} /> Restart
              </button>
              <button type="button" className={toolbar} onClick={() => setLarge((v) => !v)}>
                {large ? <Minimize2 size={13} /> : <Maximize2 size={13} />} {large ? "Back to case study" : "Full screen"}
              </button>
            </div>
          )}
        </div>

        <div className={`relative w-full overflow-hidden rounded-2xl bg-[#10233f] ${large ? "min-h-0 flex-1" : "h-[78svh] min-h-[30rem] max-h-[46rem]"}`}>
          {started && !blocked ? (
            <iframe
              key={run}
              src={source}
              title="Jooi AI live demo: patient chat and receptionist dashboard"
              className="absolute inset-0 h-full w-full border-0 bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms allow-modals"
              allow="microphone; autoplay"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
              <img src={cover} alt="" className="absolute inset-0 h-full w-full object-cover opacity-10" />
              <div className="relative max-w-md">
                {blocked ? (
                  <>
                    <p className="font-serif text-2xl font-semibold">The live demo can't run in this preview</p>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-white/80">
                      This preview host blocks embedded apps. It is set up to run on the portfolio website itself.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-serif text-2xl font-semibold md:text-3xl">Try Jooi AI here</p>
                    <ul className="mt-4 space-y-2 font-sans text-sm text-white/85">
                      <li className="flex items-center justify-center gap-2"><MessageCircle size={15} /> Patient experience: chat and ask for a person</li>
                      <li className="flex items-center justify-center gap-2"><LayoutDashboard size={15} /> Receptionist dashboard: reply and call</li>
                    </ul>
                    <p className="mt-3 font-sans text-xs text-white/70">Switch between them at the top of the app.</p>
                    <button
                      type="button"
                      onClick={() => setStarted(true)}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-sm font-semibold text-[#10233f] transition-transform hover:scale-105"
                    >
                      <Play size={15} /> Start the live demo
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
        <p className="px-2 pt-2 font-sans text-[11px] leading-relaxed text-muted-foreground">
          Jooi AI handles administrative enquiries only. It does not give medical advice. Calls ask for microphone permission.
        </p>
      </div>
    </div>
  );
};

export default LiveDemo;
