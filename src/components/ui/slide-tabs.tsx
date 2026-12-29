"use client";
// Based on 21st.dev: Slide Tabs by @minhxthanh.
// Local changes: typed, takes its items as children instead of a fixed list,
// follows keyboard focus too, and remeasures when the layout changes.
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Props = {
  /** Index the pill rests on when nothing is hovered. -1 hides it. */
  active: number;
  className?: string;
  cursorClassName?: string;
  /** Receives the index under the pill, so that item can change its text colour. */
  children: (lit: number) => React.ReactNode;
};

export function SlideTabs({ active, className = "", cursorClassName = "", children }: Props) {
  const ref = useRef<HTMLUListElement>(null);
  const [hovered, setHovered] = useState(-1);
  const [position, setPosition] = useState({ left: 0, width: 0, opacity: 0 });
  const reduceMotion = useReducedMotion();
  const target = hovered >= 0 ? hovered : active;

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const tab = list.children[target] as HTMLElement | undefined;
    // The observer also runs once straight away, which places the pill.
    const observer = new ResizeObserver(() => {
      setPosition((last) => (tab ? { left: tab.offsetLeft, width: tab.offsetWidth, opacity: 1 } : { ...last, opacity: 0 }));
    });
    observer.observe(list);
    if (tab) observer.observe(tab);
    return () => observer.disconnect();
  }, [target]);

  const point = (node: EventTarget) => {
    const items = Array.from(ref.current?.children ?? []);
    // The last child is the pill itself.
    const index = items.slice(0, -1).findIndex((item) => item.contains(node as Node));
    if (index >= 0) setHovered(index);
  };

  return (
    <ul
      ref={ref}
      className={`relative isolate ${className}`}
      onMouseOver={(e) => point(e.target)}
      onMouseLeave={() => setHovered(-1)}
      onFocus={(e) => point(e.target)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHovered(-1)}
    >
      {children(target)}
      <motion.li
        aria-hidden
        role="presentation"
        initial={false}
        animate={position}
        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 34 }}
        className={`absolute -z-10 rounded-full ${cursorClassName}`}
      />
    </ul>
  );
}
