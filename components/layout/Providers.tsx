"use client";

import { LazyMotion, domAnimation } from "framer-motion";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";

/**
 * Provider wrapper.
 *
 * - LazyMotion + domAnimation: lazy-loads the Framer Motion DOM-animation feature
 *   bundle (saves ~25kb gzipped on initial JS download). All `motion.*` and `m.*`
 *   calls inside the tree pick up the loaded features automatically.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <TooltipProvider>
        {children}
        <Toaster />
        <Sonner />
      </TooltipProvider>
    </LazyMotion>
  );
}
