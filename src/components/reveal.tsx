"use client";

import { useEffect, useRef } from "react";

/** Slides its content up the first time it scrolls into view. Visible without JavaScript. */
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    // Leave anything already on screen alone, so it does not blink.
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("reveal-wait");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.remove("reveal-wait");
      observer.disconnect();
    }, { rootMargin: "0px 0px -10% 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
