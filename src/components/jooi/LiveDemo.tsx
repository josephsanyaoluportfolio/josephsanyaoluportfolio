import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { LayoutDashboard, MessageCircle, Play, RotateCcw, X } from "lucide-react";
import { useOverlay } from "@/hooks/useOverlay";
import cover from "@/assets/jooi/cover.webp";

// The hosted app. Loaded only inside the frame below; never printed or linked.
const source = ["https://", "jooi-ai", ".vercel", ".app/"].join("");

/**
 * The working Jooi AI app, opened over the case study at the full size of the
 * visitor's screen. The frame is sandboxed without pop-ups or top navigation,
 * so it can't open a tab or move visitors off the page.
 */
const LiveDemo = () => {
  const [open, setOpen] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [run, setRun] = useState(0);
  const close = useCallback(() => setOpen(false), []);
  useOverlay(open, close);

  useEffect(() => {
    // Chat previews don't allow an app inside a page: say where it does open
    const refused = (e: SecurityPolicyViolationEvent) => {
      if (e.blockedURI.includes("jooi-ai")) setBlocked(true);
    };
    document.addEventListener("securitypolicyviolation", refused);
    return () => document.removeEventListener("securitypolicyviolation", refused);
  }, []);

  const tool = "inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 font-sans text-xs font-semibold transition-colors";

  return (
    <div className="rounded-3xl border border-border bg-card p-2 shadow-sm sm:p-3">
      <p className="flex items-center gap-2 px-2 pb-2 pt-1 font-sans text-xs text-muted-foreground">
        <span className="h-2 w-2 shrink-0 rounded-full bg-[#0b7a75]" />
        Demo clinic: Lumen Dental. Please use made-up details.
      </p>
      <div className="relative flex min-h-[26rem] items-center justify-center overflow-hidden rounded-2xl bg-[#10233f] px-6 py-10 text-center text-white">
        <img src={cover} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-10" />
        <div className="relative max-w-md">
          <p className="font-serif text-2xl font-semibold md:text-3xl">Try Jooi AI here</p>
          <ul className="mt-4 space-y-2 font-sans text-sm text-white/85">
            <li className="flex items-center justify-center gap-2"><MessageCircle size={15} className="shrink-0" /> Patient experience: chat and ask for a person</li>
            <li className="flex items-center justify-center gap-2"><LayoutDashboard size={15} className="shrink-0" /> Receptionist dashboard: reply and call</li>
          </ul>
          <p className="mt-3 font-sans text-xs text-white/70">Switch between them at the top of the app.</p>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-sm font-semibold text-[#10233f] transition-transform hover:scale-105"
          >
            <Play size={15} /> Start the live demo
          </button>
        </div>
      </div>
      <p className="px-2 pt-2 font-sans text-[11px] leading-relaxed text-muted-foreground">
        Jooi AI handles administrative enquiries only. It does not give medical advice. Calls ask for microphone permission.
      </p>

      {open && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Jooi AI"
          className="fixed inset-x-0 top-0 z-[120] flex h-[100dvh] flex-col bg-[#10233f] pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] duration-200 animate-in fade-in"
        >
          <div className="flex shrink-0 items-center justify-between gap-2 px-3 py-2">
            <p className="truncate font-serif text-base font-semibold text-white">Jooi AI</p>
            <div className="flex items-center gap-2">
              {!blocked && (
                <button type="button" onClick={() => setRun((n) => n + 1)} className={`${tool} bg-white/10 text-white hover:bg-white/20`}>
                  <RotateCcw size={14} /> Restart
                </button>
              )}
              <button type="button" onClick={close} autoFocus className={`${tool} bg-white text-[#10233f] hover:bg-white/85`}>
                <X size={15} /> Close
              </button>
            </div>
          </div>
          <div className="relative min-h-0 flex-1 bg-white">
            {blocked ? (
              <div className="flex h-full flex-col items-center justify-center bg-[#10233f] px-6 text-center text-white">
                <p className="font-serif text-2xl font-semibold">Opens on the live website</p>
                <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-white/80">This chat preview can't load an app inside a page.</p>
              </div>
            ) : (
              <iframe
                key={run}
                src={source}
                title="Jooi AI: patient chat and receptionist dashboard"
                className="absolute inset-0 h-full w-full border-0"
                sandbox="allow-scripts allow-same-origin allow-forms allow-modals"
                allow="microphone; autoplay"
                referrerPolicy="no-referrer"
              />
            )}
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
};

export default LiveDemo;
