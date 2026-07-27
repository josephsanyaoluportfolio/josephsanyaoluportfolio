import { CSSProperties } from "react";

export interface Glow {
  color: string;
  /** 0-1 e.g. 0.03 */
  opacity: number;
  /** CSS size, e.g. "900px" */
  size?: string;
  /** blur radius, e.g. "220px" */
  blur?: string;
  /** any of top/right/bottom/left in CSS, e.g. { top: "-10%", right: "-10%" } */
  position: Partial<Pick<CSSProperties, "top" | "right" | "bottom" | "left">>;
}

interface Props {
  /** Optional page-wide vertical linear gradient (background). */
  gradient?: string;
  glows: Glow[];
  className?: string;
}

/**
 * Absolutely positioned, pointer-events-none atmospheric layer.
 * Place inside a `position: relative; overflow: hidden` container.
 * Renders behind content (z-index 0). Content should sit at z-10 or higher.
 */
const AmbientBackground = ({ gradient, glows, className = "" }: Props) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 ${className}`}
      style={gradient ? { background: gradient } : undefined}
    >
      {glows.map((g, i) => {
        const size = g.size ?? "900px";
        const blur = g.blur ?? "220px";
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              width: size,
              height: size,
              borderRadius: "9999px",
              filter: `blur(${blur})`,
              background: `radial-gradient(circle, ${g.color} 0%, transparent 70%)`,
              opacity: g.opacity,
              ...g.position,
            }}
          />
        );
      })}
    </div>
  );
};

export default AmbientBackground;
