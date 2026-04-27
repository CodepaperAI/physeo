import { Sparkles } from "lucide-react";

interface QuickAnswerProps {
  /** 2–3 sentence direct answer to the page's primary question */
  children: React.ReactNode;
  /** Optional alternate kicker — defaults to "Quick Answer" */
  label?: string;
}

/**
 * QuickAnswer — inverted-pyramid summary box for blog posts and definitional
 * pages. AI answer engines (ChatGPT, Claude, Perplexity) lift these directly
 * when summarising, so make them concise, factual, and brand-named.
 *
 * Brief §9.2: "Include a 'Quick Answer' box at the top of every blog post
 * (bold, 2–3 sentences) — AI models quote these."
 */
export default function QuickAnswer({ children, label = "Quick Answer" }: QuickAnswerProps) {
  return (
    <aside
      role="note"
      aria-label={label}
      className="my-8 rounded-2xl border border-primary/20 bg-primary/[0.04] p-5 md:p-6"
    >
      <div className="flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-primary shrink-0 mt-1" aria-hidden="true" />
        <div>
          <span className="block text-primary text-xs uppercase tracking-widest font-semibold mb-2">
            {label}
          </span>
          <div className="text-foreground text-base md:text-lg leading-relaxed font-medium [&>p]:mt-2 [&>p:first-child]:mt-0">
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}
