import { useEffect, useRef, useState, type TransitionEvent } from "react";
import { portfolio } from "../data/portfolio";

/**
 * Modern minimal intro preloader: a precision counter (000 → 100%) with a filling bar,
 * then slides upward away. Skipped swiftly under reduced-motion.
 */
export default function Loader({ ready, onDone }: { ready: boolean; onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);
  const doneRef = useRef(false);
  const exitStartedRef = useRef(false);
  const readyRef = useRef(ready);
  const startTimeRef = useRef(0);
  const durationRef = useRef(900);
  const finishExitRef = useRef<() => void>(() => {});
  const beginExitRef = useRef<() => void>(() => {});
  readyRef.current = ready;

  useEffect(() => {
    document.body.classList.add("is-loading");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 120 : 900;
    const exitDuration = reduce ? 0 : 600;
    durationRef.current = duration;
    startTimeRef.current = performance.now();
    doneRef.current = false;
    exitStartedRef.current = false;
    const start = performance.now();
    let raf = 0;
    let exitTimer = 0;
    let active = true;

    const finish = () => {
      if (!active || doneRef.current) return;
      doneRef.current = true;
      document.body.classList.remove("is-loading");
      onDone();
    };

    const beginExit = () => {
      if (!active || exitStartedRef.current) return;
      exitStartedRef.current = true;
      setCount(100);
      setExiting(true);
      if (exitDuration === 0) finish();
      else exitTimer = window.setTimeout(finish, exitDuration + 120);
    };
    finishExitRef.current = finish;
    beginExitRef.current = beginExit;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.min(92, Math.round(eased * 92)));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else if (readyRef.current) beginExit();
    };
    raf = requestAnimationFrame(tick);

    return () => {
      active = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(exitTimer);
      document.body.classList.remove("is-loading");
    };
  }, [onDone]);

  useEffect(() => {
    if (ready && performance.now() - startTimeRef.current >= durationRef.current) {
      beginExitRef.current();
    }
  }, [ready]);

  const finishOnTransition = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && event.propertyName === "transform") {
      finishExitRef.current();
    }
  };

  return (
    <div
      className={`loader ${exiting ? "done" : ""}`}
      onTransitionEnd={finishOnTransition}
      style={{
        transform: exiting ? "translateY(-100%)" : "none",
        opacity: exiting ? 0 : 1,
        transition: exiting ? "transform 0.6s var(--ease), opacity 0.6s var(--ease)" : "none",
      }}
      aria-hidden={exiting}
    >
      <div className="flex items-center justify-between label font-mono text-xs">
        <span className="text-[var(--text)] font-semibold">{portfolio.wordmark}</span>
        <span className="label-accent">{portfolio.system.id}</span>
      </div>

      <div className="flex flex-col items-center justify-center text-center gap-4 my-auto">
        <span className="label text-xs tracking-widest text-[var(--muted)]">INITIALIZING ENVIRONMENT</span>
        <div
          className="display text-6xl sm:text-8xl md:text-9xl text-[var(--text)]"
          style={{ lineHeight: 1 }}
        >
          {String(count).padStart(3, "0")}
          <span className="accent-word">%</span>
        </div>
      </div>

      <div className="flex items-end justify-between gap-6">
        <span className="font-mono text-sm text-[var(--text)]">
          {portfolio.name}
        </span>
        <div className="loader-bar flex-1 max-w-[280px] h-1 bg-[var(--surface-3)] rounded-full overflow-hidden">
          <i
            className="h-full bg-[var(--accent)] rounded-full transition-all duration-75 block"
            style={{ width: `${count}%`, boxShadow: "0 0 10px rgba(0,242,254,0.6)" }}
          />
        </div>
        <span className="label text-xs font-mono">{portfolio.roleLine.split("/")[0].trim()}</span>
      </div>
    </div>
  );
}
