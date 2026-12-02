"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { PROJECTS } from "@/lib/projects";
import type { NavigationTarget } from "@/lib/book-motion";

const chapters = [
  { id: "cover", label: "Cover" },
  { id: "title", label: "Title" },
  { id: "about", label: "About" },
  ...PROJECTS.map(p => ({ id: p.slug, label: p.name })),
  { id: "capabilities", label: "Capabilities" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];
const links = [
  { id: "about", label: "About" }, { id: "expend", label: "Work" },
  { id: "capabilities", label: "Capabilities" }, { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

export default function SiteHeader({ active, busy, reading, onToggleReading, onNavigate }: Readonly<{
  active: NavigationTarget; busy: boolean; reading: boolean;
  onToggleReading: () => void;
  onNavigate: (target: NavigationTarget) => boolean;
}>) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const close = (restore = true) => {
    setOpen(false);
    if (restore) {
      const previous = previousFocus.current;
      (previous?.isConnected && !previous.matches(":disabled") ? previous : toggle.current)?.focus({ preventScroll: true });
    }
  };

  useEffect(() => {
    if (!open) return;
    const esc = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        (previousFocus.current?.isConnected ? previousFocus.current : toggle.current)?.focus({ preventScroll: true });
      }
    };
    const click = (e: globalThis.PointerEvent) => {
      if (e.target instanceof Node && !panel.current?.contains(e.target) && !toggle.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", click);
    return () => {
      document.removeEventListener("keydown", esc);
      document.removeEventListener("pointerdown", click);
    };
  }, [open]);

  const go = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (onNavigate(id)) close(false);
  };
  const activeLink = PROJECTS.some(p => p.slug === active) ? "expend" : active;

  return (
    <header className="site-header">
      <a href="#book-main" className="skip-link" onClick={e => {
        e.preventDefault();
        document.getElementById("book-main")?.focus({ preventScroll: true });
      }}>Skip to main content</a>
      <nav className="site-nav" aria-label="Primary navigation" data-open={open}>
        <a href="#cover" className="nav-brand" onClick={go("cover")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/AI-favicon.svg" alt="" className="nav-logo" aria-hidden="true" /> Monograph
        </a>
        <ul className="nav-links desktop-nav">
          {links.map(({ id, label }) => <li key={id}><a href={"#" + id}
            className={activeLink === id ? "nav-active" : undefined}
            aria-current={activeLink === id ? "page" : undefined}
            aria-disabled={busy || undefined} onClick={go(id)}>{label}</a></li>)}
        </ul>
        <button ref={toggle} id="contents-toggle" type="button" className="nav-toggle contents-toggle"
          aria-expanded={open} aria-controls="primary-menu" aria-label={open ? "Close menu" : "Open contents menu"}
          onClick={() => {
            if (open) close();
            else { previousFocus.current = document.activeElement as HTMLElement; setOpen(true); }
          }}>{open ? "Close ×" : "Contents ☰"}</button>
        <div ref={panel} id="primary-menu" className="contents-panel" inert={!open} aria-hidden={!open}>
          <p className="contents-heading">Contents.</p>
          <ul>
            {chapters.map(({ id, label }, i) => <li key={id}><a href={"#" + id}
              aria-current={active === id ? "page" : undefined}
              aria-disabled={busy || undefined} onClick={go(id)}>
              <span>{label}</span><span aria-hidden="true">{String(i).padStart(2, "0")}</span>
            </a></li>)}
          </ul>
          <button type="button" className="reading-mode-toggle" aria-pressed={reading} disabled={busy}
            onClick={() => { onToggleReading(); close(false); }}>
            {reading ? "Return to book view" : "Read without page turns"}
          </button>
        </div>
      </nav>
    </header>
  );
}
