import { useEffect, useRef } from "react";

const FRAME_COUNT = 299;
const FRAME_ROOT = `${import.meta.env.BASE_URL}assets/hero-sequence/ezgif-frame-`;
const CACHE_LIMIT = 8;

type PortraitState = { left: number; top: number; width: number; height: number; opacity: number };
type SectionState = { id: string; portrait: PortraitState };

const HERO: PortraitState = { left: 0, top: 0, width: 1, height: 1, opacity: 1 };
const SECTION_STATES: SectionState[] = [
  { id: "top", portrait: HERO },
  { id: "about", portrait: { left: 0.57, top: 0.1, width: 0.43, height: 0.8, opacity: 0.38 } },
  { id: "expertise", portrait: { left: 0.63, top: 0.15, width: 0.37, height: 0.7, opacity: 0.32 } },
  { id: "work", portrait: { left: 0.02, top: 0.2, width: 0.34, height: 0.6, opacity: 0.28 } },
  { id: "creative", portrait: { left: 0.64, top: 0.14, width: 0.36, height: 0.72, opacity: 0.32 } },
  { id: "journey", portrait: { left: 0.02, top: 0.18, width: 0.34, height: 0.62, opacity: 0.28 } },
  { id: "certificates", portrait: { left: 0.63, top: 0.15, width: 0.37, height: 0.7, opacity: 0.32 } },
  { id: "contact", portrait: { left: 0.58, top: 0.12, width: 0.42, height: 0.76, opacity: 0.3 } },
];

function frameUrl(frame: number) {
  return `${FRAME_ROOT}${String(frame).padStart(3, "0")}.jpg`;
}

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function interpolate(a: PortraitState, b: PortraitState, progress: number): PortraitState {
  const t = smooth(progress);
  return {
    left: mix(a.left, b.left, t),
    top: mix(a.top, b.top, t),
    width: mix(a.width, b.width, t),
    height: mix(a.height, b.height, t),
    opacity: mix(a.opacity, b.opacity, t),
  };
}

export default function GlobalPortraitLayer({ active, onFirstFrameReady }: { active: boolean; onFirstFrameReady: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!active || !canvas || !context) return;

    const cache = new Map<number, HTMLImageElement>();
    const pending = new Map<number, HTMLImageElement>();
    const decoding = new Set<number>();
    let frameRaf = 0;
    let disposed = false;
    let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let currentFrame = reducedMotion ? FRAME_COUNT : 1;
    let previousFrame = currentFrame;
    let lastPaintKey = "";
    let lastPaintBox: { x: number; y: number; width: number; height: number } | null = null;
    let displayedImage: HTMLImageElement | null = null;
    let displayedFrame = 0;
    let target: PortraitState = HERO;
    let readySignaled = false;
    let watchdog = 0;
    let anchors: { id: string; top: number }[] = [];
    let heroStart = 0;
    let heroLength = 1;
    let queueRender = () => {};

    const signalReady = () => {
      if (readySignaled) return;
      readySignaled = true;
      window.clearTimeout(watchdog);
      onFirstFrameReady();
    };

    const paint = (image: HTMLImageElement, imageFrame = currentFrame) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(window.innerWidth * dpr));
      const height = Math.max(1, Math.round(window.innerHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        lastPaintBox = null;
      }
      const x = target.left * width;
      const y = target.top * height;
      const boxWidth = target.width * width;
      const boxHeight = target.height * height;
      const scale = Math.max(boxWidth / image.naturalWidth, boxHeight / image.naturalHeight);
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      if (lastPaintBox) {
        const clearLeft = Math.min(x, lastPaintBox.x);
        const clearTop = Math.min(y, lastPaintBox.y);
        const clearRight = Math.max(x + boxWidth, lastPaintBox.x + lastPaintBox.width);
        const clearBottom = Math.max(y + boxHeight, lastPaintBox.y + lastPaintBox.height);
        context.clearRect(clearLeft, clearTop, clearRight - clearLeft, clearBottom - clearTop);
      } else {
        context.clearRect(0, 0, width, height);
      }
      context.save();
      context.beginPath();
      context.rect(x, y, boxWidth, boxHeight);
      context.clip();
      context.drawImage(image, x + (boxWidth - drawWidth) / 2, y + (boxHeight - drawHeight) / 2, drawWidth, drawHeight);
      context.restore();
      lastPaintBox = { x, y, width: boxWidth, height: boxHeight };
      displayedImage = image;
      displayedFrame = imageFrame;
      canvas.style.opacity = String(target.opacity);
      lastPaintKey = `${imageFrame}:${Math.round(x)}:${Math.round(y)}:${Math.round(boxWidth)}:${Math.round(boxHeight)}:${target.opacity.toFixed(3)}`;
      signalReady();
    };

    const touch = (frame: number) => {
      const image = cache.get(frame);
      if (image) {
        cache.delete(frame);
        cache.set(frame, image);
      }
      return image;
    };

    const load = (frame: number, priority = false): Promise<HTMLImageElement | null> => {
      const normalized = Math.max(1, Math.min(FRAME_COUNT, frame));
      const cached = touch(normalized);
      if (cached) return Promise.resolve(cached);
      if (pending.has(normalized)) return Promise.resolve(null);
      if (pending.size >= 5) {
        if (!priority) return Promise.resolve(null);
        const victim = [...pending.entries()]
          .filter(([frame]) => !decoding.has(frame))
          .sort((a, b) => Math.abs(b[0] - normalized) - Math.abs(a[0] - normalized))[0];
        if (!victim) return Promise.resolve(null);
        const [oldFrame, oldImage] = victim;
        pending.delete(oldFrame);
        oldImage.onload = null;
        oldImage.onerror = null;
        oldImage.removeAttribute("src");
      }

      return new Promise((resolve) => {
        const image = new Image();
        image.decoding = "async";
        image.fetchPriority = priority ? "high" : "low";
        pending.set(normalized, image);
        image.onload = async () => {
          decoding.add(normalized);
          try {
            if (image.decode) await image.decode();
          } catch {
            // A loaded image can still be drawn if decode() is unavailable or rejects.
          }
          decoding.delete(normalized);
          if (pending.get(normalized) !== image) return resolve(null);
          pending.delete(normalized);
          if (disposed) return resolve(null);
          cache.set(normalized, image);
          while (cache.size > CACHE_LIMIT) {
            const oldest = cache.keys().next().value;
            if (oldest === undefined) break;
            cache.delete(oldest);
          }
          if (normalized === currentFrame || !lastPaintKey) {
            queueRender();
            if (normalized === 1) {
              for (let preload = 2; preload <= 4; preload += 1) void load(preload);
            }
          } else if (!pending.has(currentFrame)) {
            queueRender();
          }
          resolve(image);
        };
        image.onerror = () => {
          if (pending.get(normalized) === image) {
            pending.delete(normalized);
            if (normalized === currentFrame && !readySignaled) signalReady();
          }
          resolve(null);
        };
        image.src = frameUrl(normalized);
      });
    };

    const drawCurrent = () => {
      const requestedFrame = currentFrame;
      const image = touch(requestedFrame);
      if (image) paint(image, requestedFrame);
      else void load(requestedFrame, true).then((loaded) => {
        if (loaded && currentFrame === requestedFrame) queueRender();
      });
    };

    const setFrame = (frame: number) => {
      const next = Math.max(1, Math.min(FRAME_COUNT, Math.round(frame)));
      if (next === currentFrame) return;
      currentFrame = next;
      const direction = next >= previousFrame ? 1 : -1;
      previousFrame = next;
      for (let offset = 1; offset <= 4 && pending.size < 5; offset += 1) {
        void load(next + direction * offset);
      }
    };

    const measureSections = () => {
      anchors = SECTION_STATES.flatMap(({ id }) => {
        const element = document.getElementById(id);
        if (!element) return [];
        return [{ id, top: element.getBoundingClientRect().top + window.scrollY }];
      });
      const hero = document.getElementById("top");
      heroStart = anchors.find((anchor) => anchor.id === "top")?.top ?? 0;
      heroLength = Math.max(1, (hero?.offsetHeight || window.innerHeight) - window.innerHeight);
    };

    const render = () => {
      frameRaf = 0;
      if (reducedMotion) {
        const mobile = window.innerWidth <= 640;
        target = mobile
          ? { left: 0.38, top: 0.06, width: 0.62, height: 0.44, opacity: 0.25 }
          : { left: 0.63, top: 0.16, width: 0.37, height: 0.68, opacity: 0.28 };
        setFrame(FRAME_COUNT);
      } else {
        const heroProgress = Math.max(0, Math.min(1, (window.scrollY - heroStart) / heroLength));
        const sequenceProgress = Math.min(1, heroProgress / 0.72);
        setFrame(1 + sequenceProgress * (FRAME_COUNT - 1));

        let current = anchors[0] || { id: "top", top: 0 };
        let next = anchors[1];
        for (let index = 0; index < anchors.length - 1; index += 1) {
          if (window.scrollY >= anchors[index].top) {
            current = anchors[index];
            next = anchors[index + 1];
          }
        }
        const currentState = SECTION_STATES.find((item) => item.id === current?.id)?.portrait || HERO;
        const nextState = SECTION_STATES.find((item) => item.id === next?.id)?.portrait || currentState;
        const progress = next && next.top > current.top ? (window.scrollY - current.top) / (next.top - current.top) : 1;
        target = current?.id === "top"
          ? interpolate(HERO, SECTION_STATES[1].portrait, (heroProgress - 0.72) / 0.28)
          : interpolate(currentState, nextState, progress);
      }

      const width = Math.max(1, Math.round(window.innerWidth * Math.min(window.devicePixelRatio || 1, 2)));
      const height = Math.max(1, Math.round(window.innerHeight * Math.min(window.devicePixelRatio || 1, 2)));
      const keyFor = (frame: number) => `${frame}:${Math.round(target.left * width)}:${Math.round(target.top * height)}:${Math.round(target.width * width)}:${Math.round(target.height * height)}:${target.opacity.toFixed(3)}`;
      const cached = touch(currentFrame);
      if (cached) {
        if (keyFor(currentFrame) !== lastPaintKey) paint(cached, currentFrame);
      } else {
        let fallbackImage = displayedImage;
        let fallbackFrame = displayedFrame;
        if (!fallbackImage) {
          for (const [frame, image] of cache) {
            if (!fallbackImage || Math.abs(frame - currentFrame) < Math.abs(fallbackFrame - currentFrame)) {
              fallbackImage = image;
              fallbackFrame = frame;
            }
          }
        }
        if (fallbackImage && keyFor(fallbackFrame) !== lastPaintKey) paint(fallbackImage, fallbackFrame);
        if (!pending.has(currentFrame)) drawCurrent();
      }
    };

    const requestRender = () => {
      if (!frameRaf) frameRaf = requestAnimationFrame(render);
    };
    queueRender = requestRender;
    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      requestRender();
    };
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    measureSections();
    const content = document.querySelector(".route-content main");
    const resizeObserver = content && "ResizeObserver" in window
      ? new ResizeObserver(() => {
          measureSections();
          requestRender();
        })
      : null;
    if (content) resizeObserver?.observe(content);
    void document.fonts?.ready.then(() => {
      if (!disposed) {
        measureSections();
        requestRender();
      }
    });

    const initial = reducedMotion ? FRAME_COUNT : 1;
    currentFrame = initial;
    void load(initial, true);
    watchdog = window.setTimeout(signalReady, 7000);
    render();
    const onScroll = () => {
      if (!reducedMotion) requestRender();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const onResize = () => {
      measureSections();
      requestRender();
    };
    window.addEventListener("resize", onResize);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      disposed = true;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", onMotionChange);
      cancelAnimationFrame(frameRaf);
      window.clearTimeout(watchdog);
      resizeObserver?.disconnect();
      cache.clear();
      for (const image of pending.values()) {
        image.onload = null;
        image.onerror = null;
        image.removeAttribute("src");
      }
      pending.clear();
      decoding.clear();
    };
  }, [active, onFirstFrameReady]);

  if (!active) return null;
  return <canvas ref={canvasRef} className="global-portrait-canvas" aria-hidden="true" />;
}
