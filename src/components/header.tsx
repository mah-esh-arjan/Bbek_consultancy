"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/content/nav";
import { site } from "@/content/site";
import { SlideTabs } from "./ui/slide-tabs";

export function Header() {
  const pathname = usePathname();
  // Menu state is tied to the page it was opened on, so navigating closes it.
  const [state, setState] = useState({ path: pathname, menu: false, group: "" });
  const current = state.path === pathname ? state : { path: pathname, menu: false, group: "" };
  const close = () => setState({ path: pathname, menu: false, group: "" });

  // The section the visitor is in, and the dropdown that is open, if any.
  const activeIndex = nav.findIndex((item) =>
    item.children
      ? item.children.some((c) => c.href === pathname)
      : pathname === item.href || pathname.startsWith(`${item.href}/`),
  );
  const openIndex = nav.findIndex((item) => item.label === current.group);

  return (
    <header data-section="Top bar" className="sticky top-0 z-40 border-b border-line bg-surface" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-3">
        <Link href="/" onClick={close} className="font-display text-2xl font-bold">
          {site.name}
        </Link>
        <button
          type="button"
          className="min-h-11 px-2 font-semibold xl:hidden"
          aria-expanded={current.menu}
          aria-controls="main-menu"
          onClick={() => setState({ ...current, menu: !current.menu })}
        >
          {current.menu ? "Close" : "Menu"}
        </button>
        <nav
          id="main-menu"
          aria-label="Main"
          className={`${current.menu ? "block" : "hidden"} w-full xl:block xl:w-auto max-xl:max-h-[calc(100svh-5rem)] max-xl:overflow-y-auto`}
          onBlur={(e) => {
            // Close an open dropdown when focus leaves the menu on desktop.
            if (!current.menu && !e.currentTarget.contains(e.relatedTarget)) close();
          }}
        >
          <SlideTabs
            active={openIndex >= 0 ? openIndex : activeIndex}
            className="flex flex-col xl:flex-row xl:items-center"
            cursorClassName="top-0 hidden h-11 bg-accent xl:block"
          >
            {(lit) => nav.map((item, i) => {
              const open = current.group === item.label;
              const id = `menu-${item.label.toLowerCase().replaceAll(" ", "-")}`;
              // White text under the green pill (desktop only), green for the current section.
              const tone = `transition-colors xl:px-2.5 ${i === activeIndex ? "text-accent" : "text-heading"} ${i === lit ? "xl:text-surface" : ""}`;
              return (
                <li key={item.label} className="xl:relative">
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        className={`flex min-h-11 w-full items-center gap-1.5 font-semibold ${tone}`}
                        aria-expanded={open}
                        aria-controls={id}
                        onClick={() => setState({ ...current, group: open ? "" : item.label })}
                      >
                        {item.label}
                        <span aria-hidden className={`mb-1 size-1.5 border-r-2 border-b-2 border-current ${open ? "rotate-[225deg]" : "rotate-45"}`} />
                      </button>
                      <ul
                        id={id}
                        hidden={!open}
                        className="border-l border-line pl-3 xl:absolute xl:top-full xl:left-0 xl:z-20 xl:w-64 xl:rounded-xl xl:border xl:bg-surface xl:p-2"
                      >
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} onClick={close} aria-current={child.href === pathname ? "page" : undefined} className="block rounded-lg px-2 py-2 hover:bg-subtle aria-[current=page]:bg-accent-tint aria-[current=page]:text-accent">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link href={item.href!} onClick={close} aria-current={pathname === item.href ? "page" : undefined} className={`flex min-h-11 items-center font-semibold ${tone}`}>
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </SlideTabs>
        </nav>
      </div>
    </header>
  );
}
