import { useEffect, useRef } from "react";

/**
 * Custom Tech Reticle Cursor (Diamond Edition):
 * Replaces circles with a precise central crosshair and an outer 
 * reticle that dynamically folds into a rotating Diamond shape when hovering.
 */
export default function Cursor() {
  const crossRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    document.documentElement.classList.add("has-cursor");

    const cross = crossRef.current!;
    const reticle = reticleRef.current!;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let reticleX = mouseX;
    let reticleY = mouseY;
    let scale = 1;
    let targetScale = 1;
    let rotation = 0;
    let targetRotation = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cross.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      const t = (e.target as HTMLElement)?.closest(
        "a, button, .chip, .tag, .cap-row, [data-cursor]"
      );

      if (t) {
        const type = t.getAttribute("data-cursor");
        if (type === "expand") {
          targetScale = 1.35;
          targetRotation = 45; // Diamond alignment
          reticle.classList.add("cursor-reticle-expand");
          reticle.classList.remove("cursor-reticle-hover");
        } else {
          targetScale = 1.15;
          targetRotation = 45; // Turn into a neat diamond outline
          reticle.classList.add("cursor-reticle-hover");
          reticle.classList.remove("cursor-reticle-expand");
        }
      } else {
        targetScale = 1;
        targetRotation = 0; // Return to square brackets
        reticle.classList.remove("cursor-reticle-hover", "cursor-reticle-expand");
      }
    };

    const onDown = () => {
      targetScale = 0.75;
      targetRotation = 135; // rotate further on click
    };
    
    const onUp = () => {
      targetScale = 1.15;
      targetRotation = 45;
    };

    const loop = () => {
      reticleX += (mouseX - reticleX) * 0.18;
      reticleY += (mouseY - reticleY) * 0.18;
      
      scale += (targetScale - scale) * 0.2;
      rotation += (targetRotation - rotation) * 0.15;

      reticle.style.transform = `translate3d(${reticleX}px, ${reticleY}px, 0) scale(${scale}) rotate(${rotation}deg)`;
      raf = requestAnimationFrame(loop);
    };
    loop();

    const onMouseLeaveDoc = () => {
      cross.style.opacity = "0";
      reticle.style.opacity = "0";
    };
    const onMouseEnterDoc = () => {
      cross.style.opacity = "1";
      reticle.style.opacity = "1";
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onMouseLeaveDoc);
    document.addEventListener("mouseenter", onMouseEnterDoc);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onMouseLeaveDoc);
      document.removeEventListener("mouseenter", onMouseEnterDoc);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      {/* Outer corner-bracket target reticle */}
      <div ref={reticleRef} className="cursor-reticle" aria-hidden="true">
        <span className="cursor-bracket bracket-tl" />
        <span className="cursor-bracket bracket-tr" />
        <span className="cursor-bracket bracket-bl" />
        <span className="cursor-bracket bracket-br" />
      </div>

      {/* Precise center crosshair */}
      <div ref={crossRef} className="cursor-cross" aria-hidden="true">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
    </>
  );
}
