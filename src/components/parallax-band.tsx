"use client";

import { useEffect, useRef } from "react";
import { Photo } from "./photo";

type Props = { title: string; lead: string; image: string };

/** Full-width photo that scrolls more slowly than the page around it. */
export function ParallaxBand({ title, lead, image }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      // Distance of the section's middle from the window's middle: zero when centred.
      el.style.setProperty("--offset", `${top + height / 2 - window.innerHeight / 2}px`);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section data-section="About parallax" ref={ref} className="parallax">
      <div className="parallax-photo">
        <Photo src={image} alt="" className="h-full" sizes="100vw" />
      </div>
      <div className="parallax-text wrap">
        <h2 className="text-4xl sm:text-6xl">{title}</h2>
        <p className="mx-auto mt-5 text-xl">{lead}</p>
      </div>
    </section>
  );
}
