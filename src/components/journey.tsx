"use client";

import { useEffect, useRef } from "react";

type Step = { name: string; text: string };

/** A winding path through the middle of each row. x is a percentage of the width. */
function path(count: number, left: number) {
  const x = (i: number) => (i % 2 ? 100 - left : left);
  let d = `M ${x(0)} 50`;
  for (let i = 1; i < count; i++) {
    const y = i * 100 + 50;
    d += ` C ${x(i - 1)} ${y - 50}, ${x(i)} ${y - 50}, ${x(i)} ${y}`;
  }
  return d;
}

/** Zig-zag list of steps. The dotted line follows the reader down the page. */
export function Journey({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const drawn = Math.min(1, Math.max(0, (window.innerHeight * 0.7 - top) / height));
      el.style.setProperty("--drawn", String(drawn));
      // Dots travel along the line as the page scrolls.
      el.style.setProperty("--flow", `${top}px`);
      el.querySelectorAll("li").forEach((li, i) => li.toggleAttribute("data-ahead", drawn < (i + 0.5) / steps.length));
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [steps.length]);

  const line = (left: number, className: string) => (
    <svg aria-hidden className={`journey-line ${className}`} viewBox={`0 0 100 ${steps.length * 100}`} preserveAspectRatio="none">
      <path className="journey-track" d={path(steps.length, left)} />
      <path className="journey-drawn" d={path(steps.length, left)} />
    </svg>
  );

  return (
    <div ref={ref} className="journey">
      {line(43, "md:hidden")}
      {line(23, "hidden md:block")}
      <ol>
        {steps.map((step, i) => (
          <li key={step.name} className="journey-row">
            <div className="journey-card">
              <span aria-hidden className="journey-number">{i + 1}</span>
              <div>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
