'use client';
// From 21st.dev: FlowButton by @xubohuah.
// Local changes: optional href (renders a link), and colours read from --flow-* variables
// so it can sit on dark backgrounds. Without them it looks like the original.
import { ArrowRight } from 'lucide-react';

export function FlowButton({ text = "Modern Button", href }: { text?: string; href?: string }) {
  const Tag = href ? 'a' : 'button';

  return (
    <Tag href={href} className="group relative inline-flex items-center gap-1 overflow-hidden rounded-[100px] border-[1.5px] border-[color:var(--flow-border,#33333366)] bg-transparent px-8 py-3 text-sm font-semibold text-[color:var(--flow-ink,#111111)] cursor-pointer transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-transparent hover:text-[color:var(--flow-on-fill,#ffffff)] hover:rounded-[12px] active:scale-[0.95] motion-reduce:transition-none">
      {/* Left arrow (arr-2) */}
      <ArrowRight
        aria-hidden
        className="absolute w-4 h-4 left-[-25%] stroke-[color:var(--flow-ink,#111111)] fill-none z-[9] group-hover:left-4 group-hover:stroke-[color:var(--flow-on-fill,#ffffff)] transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none"
      />

      {/* Text */}
      <span className="relative z-[1] -translate-x-3 group-hover:translate-x-3 transition-all duration-[800ms] ease-out motion-reduce:transition-none">
        {text}
      </span>

      {/* Circle */}
      <span aria-hidden className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[var(--flow-fill,#111111)] rounded-[50%] opacity-0 group-hover:w-[280px] group-hover:h-[280px] group-hover:opacity-100 transition-all duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none"></span>

      {/* Right arrow (arr-1) */}
      <ArrowRight
        aria-hidden
        className="absolute w-4 h-4 right-4 stroke-[color:var(--flow-ink,#111111)] fill-none z-[9] group-hover:right-[-25%] group-hover:stroke-[color:var(--flow-on-fill,#ffffff)] transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none"
      />
    </Tag>
  );
}
