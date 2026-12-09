import { useCallback, useEffect, useRef, useState } from "react";
import { HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import Cursor from "./components/Cursor";
import Loader from "./components/Loader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Capabilities from "./components/Capabilities";
import Projects from "./components/Projects";
import Creative from "./components/Creative";
import Journey from "./components/Journey";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import ProjectPage from "./components/ProjectPage";
import ProjectShowcasePage from "./components/ProjectShowcasePage";
import CapabilitiesPage from "./components/CapabilitiesPage";
import CertificateDetailPage from "./components/CertificateDetailPage";
import { useScrollReveal } from "./lib/hooks";
import GlobalPortraitLayer from "./components/GlobalPortraitLayer";
import { AuroraBackground } from "./components/ui/aurora-background";

/** Home page — all main sections. */
function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Capabilities />
      <Projects />
      <Creative />
      <Journey />
      <Certificates />
      <Contact />
    </main>
  );
}

/**
 * Handles scroll behaviour on route changes:
 * - navigating with state.scrollTo → scroll to that section (used by nav links)
 * - any other navigation → jump to the top
 */
function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (target && location.pathname === "/") {
      requestAnimationFrame(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior });
        else window.scrollTo({ top: 0 });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);
  return null;
}

function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const update = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (ref.current) ref.current.style.transform = `scaleX(${maxScroll > 0 ? window.scrollY / maxScroll : 0})`;
      });
    };
    const measure = () => {
      maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      update();
    };
    const content = document.querySelector(".route-content");
    const resizeObserver = content && "ResizeObserver" in window ? new ResizeObserver(measure) : null;
    if (content) resizeObserver?.observe(content);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
      resizeObserver?.disconnect();
    };
  }, []);

  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}

function Shell() {
  const [loaded, setLoaded] = useState(false);
  const [portraitReady, setPortraitReady] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  const location = useLocation();
  useScrollReveal(loaded && location.pathname === "/", location.pathname);
  const onFirstFrameReady = useCallback(() => setPortraitReady(true), []);
  const onLoaderDone = useCallback(() => setLoaded(true), []);
  const initialAssetsReady = fontsReady && (location.pathname !== "/" || portraitReady);

  useEffect(() => {
    let mounted = true;
    let timeout = 0;
    const fallback = new Promise<void>((resolve) => {
      timeout = window.setTimeout(resolve, 3500);
    });
    void Promise.race([document.fonts?.ready ?? Promise.resolve(), fallback]).then(() => {
      window.clearTimeout(timeout);
      if (mounted) setFontsReady(true);
    });
    return () => {
      mounted = false;
      window.clearTimeout(timeout);
    };
  }, []);

  // Initialize Lenis smooth scroll engine
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <AuroraBackground />
      <GlobalPortraitLayer active={location.pathname === "/"} onFirstFrameReady={onFirstFrameReady} />
      <Cursor />
      {!loaded && <Loader ready={initialAssetsReady} onDone={onLoaderDone} />}

      <ScrollProgress />

      <Nav />
      <ScrollManager />

      <div className="route-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:n" element={<ProjectPage />} />
          <Route path="/project/:n/showcase" element={<ProjectShowcasePage />} />
          <Route path="/capabilities/:n" element={<CapabilitiesPage />} />
          <Route path="/certificate/:id" element={<CertificateDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  );
}
