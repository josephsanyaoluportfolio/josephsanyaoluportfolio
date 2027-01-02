import { useEffect, useRef } from "react";

/**
 * For anything that takes over the screen: holds the page still behind it,
 * closes on Escape, and lets the phone's back button close it instead of
 * leaving the page. The visitor returns to exactly where they were.
 */
export function useOverlay(open: boolean, onClose: () => void) {
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const before = [root.style.overflow, document.body.style.overflow, root.style.overscrollBehavior];
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    root.style.overscrollBehavior = "none";

    window.history.pushState({ ...window.history.state, overlay: true }, "");
    const back = () => close.current();
    const key = (e: KeyboardEvent) => e.key === "Escape" && close.current();
    window.addEventListener("popstate", back);
    window.addEventListener("keydown", key);

    return () => {
      window.removeEventListener("popstate", back);
      window.removeEventListener("keydown", key);
      [root.style.overflow, document.body.style.overflow, root.style.overscrollBehavior] = before;
      if (window.history.state?.overlay) window.history.back();
    };
  }, [open]);
}
