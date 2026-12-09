"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

interface NavBarProps {
  items: NavItem[]
  className?: string
  activeTab: string
  setActiveTab: (name: string) => void
}

export function NavBar({ items, className, activeTab, setActiveTab }: NavBarProps) {
  const [, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <div
      className={cn(
        "max-w-full",
        className,
      )}
    >
      <div className="flex items-center gap-0.5 sm:gap-1 bg-[rgba(10,14,23,0.56)] border border-white/10 backdrop-blur-xl py-1 px-1 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_8px_30px_rgba(0,0,0,0.28)] max-w-full">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.name

          return (
            <a
              key={item.name}
              href={item.url}
              onClick={(e) => {
                e.preventDefault();
                setActiveTab(item.name);
              }}
              className={cn(
                "relative cursor-pointer text-[0.7rem] sm:text-[0.72rem] lg:text-[0.75rem] font-mono tracking-wider px-2 sm:px-2.5 lg:px-3.5 py-1.5 rounded-full transition-colors duration-300 flex items-center gap-1 sm:gap-1.5 shrink-0",
                "text-[var(--muted)] hover:text-[var(--accent)]",
                isActive && "text-[var(--accent)] bg-[rgba(255,255,255,0.08)] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]",
              )}
              aria-label={`Navigate to ${item.name}`}
              data-cursor
            >
              <Icon size={14} strokeWidth={2} className={cn("transition-colors", isActive ? "text-[var(--accent)]" : "text-[var(--muted)]")} />
              <span className="hidden xl:inline uppercase">{item.name}</span>
              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 w-full bg-[var(--accent)]/10 backdrop-blur-md rounded-full -z-10 border border-[var(--accent)]/30"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 30,
                  }}
                >
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-[var(--accent)] rounded-t-full">
                    <div className="absolute w-6 h-3 bg-[var(--accent)]/30 rounded-full blur-sm -top-1 -left-0.5" />
                  </div>
                </motion.div>
              )}
            </a>
          )
        })}
      </div>
    </div>
  )
}
