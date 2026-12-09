import { cn } from "@/lib/utils";
import React from "react";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children?: React.ReactNode;
  showRadialGradient?: boolean;
}

export function AuroraBackground({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) {
  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 z-0 overflow-hidden",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "absolute -inset-[10px] opacity-40 blur-[40px] will-change-transform",
          "bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,242,254,0.15),rgba(255,255,255,0))]",
          showRadialGradient &&
            "[mask-image:radial-gradient(ellipse_at_50%_40%,black_30%,transparent_80%)]"
        )}
      />
      <div
        className="absolute top-1/4 -left-1/4 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full opacity-20 blur-[90px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, rgba(99, 102, 241, 0.08) 50%, transparent 80%)",
        }}
      />
      <div
        className="absolute top-3/4 -right-1/4 w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] rounded-full opacity-20 blur-[100px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0, 242, 254, 0.2) 0%, rgba(14, 165, 233, 0.05) 50%, transparent 80%)",
        }}
      />
      {children}
    </div>
  );
}

