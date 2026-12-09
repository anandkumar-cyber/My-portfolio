import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { User, Sparkles, Briefcase, Image, Calendar, Award, Mail } from "lucide-react";
import { portfolio } from "../data/portfolio";
import { useActiveSection } from "../lib/hooks";
import { Magnetic, scrollToId } from "./ui";
import { NavBar } from "./ui/tubelight-navbar";

const LINKS = [
  { id: "about", label: "About", icon: User },
  { id: "expertise", label: "Expertise", icon: Sparkles },
  { id: "work", label: "Work", icon: Briefcase },
  { id: "creative", label: "Creative", icon: Image },
  { id: "journey", label: "Journey", icon: Calendar },
  { id: "certificates", label: "Certs", icon: Award },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === "/";
  const active = useActiveSection(LINKS.map((l) => l.id), onHome);

  // Sync section scroll triggers on click
  const handleNavChange = (name: string) => {
    const link = LINKS.find((l) => l.label === name);
    if (!link) return;

    if (location.pathname === "/") {
      scrollToId(link.id);
    } else {
      navigate("/", { state: { scrollTo: link.id } });
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Map our data-active values for the Tubelight navbar props
  const navItems = LINKS.map((l) => ({
    name: l.label,
    url: `#${l.id}`,
    icon: l.icon,
  }));

  const activeLabel = LINKS.find((l) => l.id === active)?.label || LINKS[0].label;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2.5 bg-[#05070a]/80 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)]" : "py-5 bg-[#05070a]/35 backdrop-blur-lg border-b border-white/5"
      }`}
    >
      <div className="wrap">
        <nav className="flex items-center justify-between gap-2 sm:gap-4 relative" aria-label="Primary">
          {/* Wordmark */}
          <div className="flex-1 flex items-center justify-start min-w-0">
            <Magnetic strength={0.25}>
              <button
                onClick={() => {
                  if (location.pathname === "/") scrollToId("top");
                  else navigate("/", { state: { scrollTo: "top" } });
                }}
                className="flex items-center gap-2 cursor-pointer bg-transparent border-0 text-left focus:outline-none group shrink-0"
                aria-label={`${portfolio.name} — home`}
                data-cursor
              >
                <span className="display text-xl sm:text-2xl tracking-tight group-hover:text-[var(--accent)] transition-colors duration-300">
                  {portfolio.wordmark}
                </span>
              </button>
            </Magnetic>
          </div>

          {/* Floating Tubelight NavBar */}
          <div className="flex-none flex justify-center max-w-full">
            <NavBar
              items={navItems}
              activeTab={activeLabel}
              setActiveTab={handleNavChange}
              className="nav-float-offset"
            />
          </div>

          {/* Status Pill */}
          <div className="flex-1 hidden xl:flex items-center justify-end min-w-0">
            <span className="status-pill shrink-0">
              <span className="pulse-dot" />
              <span className="hidden md:inline">{portfolio.status}</span>
              <span className="md:hidden">AVAILABLE</span>
            </span>
          </div>
        </nav>
      </div>
    </header>
  );
}
