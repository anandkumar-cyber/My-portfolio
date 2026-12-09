import type { MouseEvent, ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMagnetic } from "../lib/hooks";

/** Technical section header: "ABOUT / 01" with a hairline rule. */
export function SectionLabel({
  index,
  label,
  right,
}: {
  index?: string;
  label: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 mb-10 md:mb-14">
      <div className="flex items-center gap-3">
        <span className="label label-accent">{index}</span>
        <span className="h-px w-8 bg-[var(--border-strong)]" />
        <span className="label">{label}</span>
      </div>
      {right ? <div className="label hidden sm:block">{right}</div> : null}
    </div>
  );
}

/** Arrow glyph used across buttons / links. */
export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Magnetic wrapper — gently pulls its child toward the cursor.
 * Pass an interactive element as children.
 */
export function Magnetic({
  children,
  strength = 0.3,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useMagnetic<HTMLDivElement>(strength);
  return (
    <div ref={ref} className={className} style={{ transition: "transform 0.5s var(--ease)" }}>
      {children}
    </div>
  );
}

/**
 * Router-aware section link.
 * On the home page it smooth-scrolls to the section; from any other page
 * (e.g. a project page) it navigates home first, then scrolls to the section.
 */
export function SectionLink({
  to,
  className = "",
  children,
  onClick,
  style,
  ariaLabel,
}: {
  to: string; // element id, e.g. "work" — or "top" to scroll to the page top
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
  ariaLabel?: string;
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onClick?.();
    if (location.pathname === "/") {
      scrollToId(to);
    } else {
      navigate("/", { state: { scrollTo: to } });
    }
  };
  return (
    <a href={`#${to}`} className={className} onClick={handle} style={style} aria-label={ariaLabel}>
      {children}
    </a>
  );
}

/** Smooth-scroll to an element id (respects reduced motion). "top" = page top. */
export function scrollToId(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
  if (id === "top") {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior });
}

/** Small status dot with a label (used in "currently" list). */
export function StateDot({ state }: { state: string }) {
  const color =
    state === "ACTIVE"
      ? "#43d17a"
      : state === "EXPLORING"
        ? "var(--accent)"
        : state === "LEARNING"
          ? "var(--accent-soft)"
          : "#7c8cff";
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className="inline-block h-1.5 w-1.5 rounded-full"
        style={{ background: color, boxShadow: `0 0 8px ${color}` }}
      />
      <span className="label" style={{ color }}>
        {state}
      </span>
    </span>
  );
}
