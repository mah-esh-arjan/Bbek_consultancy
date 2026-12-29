"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/content/nav";
import { site } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  // Menu state is tied to the page it was opened on, so navigating closes it.
  const [state, setState] = useState({ path: pathname, menu: false, group: "" });
  const current = state.path === pathname ? state : { path: pathname, menu: false, group: "" };
  const close = () => setState({ path: pathname, menu: false, group: "" });

  return (
    <header data-section="Top bar" className="border-b border-line bg-surface" onKeyDown={(e) => e.key === "Escape" && close()}>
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
          className={`${current.menu ? "block" : "hidden"} w-full xl:block xl:w-auto`}
          onBlur={(e) => {
            // Close an open dropdown when focus leaves the menu on desktop.
            if (!current.menu && !e.currentTarget.contains(e.relatedTarget)) close();
          }}
        >
          <ul className="flex flex-col xl:flex-row xl:items-center xl:gap-5">
            {nav.map((item) => {
              const open = current.group === item.label;
              const id = `menu-${item.label.toLowerCase().replaceAll(" ", "-")}`;
              // Highlight the section the visitor is in.
              const active = item.children
                ? item.children.some((c) => c.href === pathname)
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
              const tone = active ? "text-accent" : "text-heading";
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
                    <Link href={item.href!} onClick={close} aria-current={pathname === item.href ? "page" : undefined} className={`flex min-h-11 items-center font-semibold hover:underline ${tone}`}>
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
