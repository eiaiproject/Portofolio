"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Book, { type BookSheet, type BookTransition } from "@/components/Book";
import SiteHeader from "@/components/SiteHeader";
import CoverFront from "@/components/book-pages/CoverFront";
import Endpaper from "@/components/book-pages/Endpaper";
import TitlePage from "@/components/book-pages/TitlePage";
import FrontMatter from "@/components/book-pages/FrontMatter";
import ProjectPage from "@/components/book-pages/ProjectPage";
import ProjectPlate from "@/components/book-pages/ProjectPlate";
import ColophonContent from "@/components/book-pages/ColophonContent";
import ContactPage from "@/components/book-pages/ContactPage";
import Verso from "@/components/book-pages/Verso";
import { PROJECTS } from "@/lib/projects";

import { durationFor, type NavigationTarget } from "@/lib/book-motion";

const aliases: Record<string, string> = {
  home: "cover", "book-main": "cover", manifesto: "about", work: "expend",
  colophon: "capabilities",
};

function readTarget(): NavigationTarget {
  const raw = window.location.hash.slice(1).toLowerCase();
  const target = aliases[raw] ?? raw;
  return ["cover", "title", "about", "capabilities", "process", "contact",
    ...PROJECTS.map(p => p.slug)].includes(target) ? target : "cover";
}

function indexFor(target: NavigationTarget, sheets: BookSheet[]) {
  const id = target === "about" ? "manifesto"
    : target === "capabilities" || target === "process"
      ? (sheets.some(s => s.id === "colophon") ? "colophon" : "contact")
      : target;
  return Math.max(0, sheets.findIndex(s => s.id === id));
}

function targetFor(id: string): NavigationTarget {
  return id === "manifesto" ? "about" : id === "colophon" ? "capabilities" : id;
}

export default function Home() {
  const [target, setTarget] = useState<NavigationTarget>("cover");
  const [flip, setFlip] = useState<BookTransition | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  const [reading, setReading] = useState(false);
  const [focusRequest, setFocusRequest] = useState<{ target: NavigationTarget; serial: number } | null>(null);
  const targetRef = useRef<NavigationTarget>("cover");
  const transaction = useRef<BookTransition | null>(null);
  const serial = useRef(0);

  const sheets = useMemo<BookSheet[]>(() => {
    const entries = PROJECTS.map((project, i) => ({
      project,
      folio: String(i + 2).padStart(2, "0"),
    }));

    const projectSheets: BookSheet[] = entries.map(({ project, folio }, i) => {
      const next = entries[i + 1];
      return {
        id: project.slug,
        front: <ProjectPage project={project} folio={folio} />,
        back: next ? (
          <ProjectPlate project={next.project} folio={next.folio} />
        ) : (
          /* Left page of the final spread — Services + The Workflow. On
             narrow screens this spread copy gets suffixed ids because the
             same content also renders as the closing recto page (below). */
          <ColophonContent folio="06" idSuffix={isMobile ? "-spread" : ""} />
        ),
      };
    });

    return [
      { id: "cover", front: <CoverFront />, back: <Endpaper /> },
      {
        /* Cream title page — the first page revealed when the cover opens. */
        id: "title",
        front: <TitlePage />,
        back: <Verso folio="01" />,
      },
      {
        id: "manifesto",
        front: <FrontMatter folio="01" />,
        /* Left page of the first project's spread. Only this first plate is
           eager — every later plate loads lazily (see ProjectPlate). */
        back: (
          <ProjectPlate
            project={entries[0].project}
            folio={entries[0].folio}
            priority
          />
        ),
      },
      ...projectSheets,
      /* Narrow screens only: the colophon becomes a real recto page right
         before the closing contact page — mirroring the desktop spread
         ([Services + Workflow] + [Contact]), so "LET'S SHIP V1." stays the
         final page. Its back is never revealed (it is only ever flipped
         past into contact). Canonical ids stay on this page copy; the
         spread copy above is suffixed instead. */
      ...(isMobile
        ? [
            {
              id: "colophon",
              front: <ColophonContent folio="06" />,
              back: <Verso folio="06" />,
            },
          ]
        : []),
      {
        id: "contact",
        front: <ContactPage folio="07" />,
        back: <Verso folio="07" />,
      },
    ];
  }, [isMobile]);


  const current = indexFor(target, sheets);
  const maxPage = sheets.length - 1;

  const cancel = useCallback(() => {
    transaction.current = null;
    setFlip(null);
  }, []);

  const focusTarget = useCallback((next: NavigationTarget) => {
    setFocusRequest({ target: next, serial: ++serial.current });
  }, []);

  const syncLocation = useCallback((next: NavigationTarget, history: "push" | "none") => {
    if (history === "push" && window.location.hash !== "#" + next) {
      window.history.pushState(null, "", "#" + next);
    }
  }, []);

  const finishFlip = useCallback((id: number) => {
    const active = transaction.current;
    if (!active || active.id !== id) return;
    transaction.current = null;
    setFlip(null);
    syncLocation(active.target, "push");
    focusTarget(active.target);
  }, [focusTarget, syncLocation]);

  // Stable semantic targets survive changes to the physical sheet array.
  useEffect(() => {
    const viewport = window.matchMedia("(max-width: 1023px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const initial = readTarget();
    targetRef.current = initial;
    setTarget(initial);
    setIsMobile(viewport.matches);
    setReduced(motion.matches);
    if (initial === "capabilities" || initial === "process") focusTarget(initial);
    const raf = requestAnimationFrame(() => setReady(true));

    const settle = () => {
      const active = transaction.current;
      if (active) {
        cancel();
        syncLocation(active.target, "push");
        focusTarget(active.target);
      }
    };
    const resize = () => { settle(); setIsMobile(viewport.matches); };
    const changeMotion = () => { settle(); setReduced(motion.matches); };
    const restore = () => {
      cancel();
      const next = readTarget();
      targetRef.current = next;
      setTarget(next);
      focusTarget(next);
    };
    viewport.addEventListener("change", resize);
    motion.addEventListener("change", changeMotion);
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", restore);
    return () => {
      cancelAnimationFrame(raf);
      viewport.removeEventListener("change", resize);
      motion.removeEventListener("change", changeMotion);
      window.removeEventListener("popstate", restore);
      window.removeEventListener("hashchange", restore);
    };
  }, [cancel, focusTarget, syncLocation]);

  // Focus and section scrolling are a consequence of settlement, never a
  // separate duration-based timer. A same-sheet jump also uses this path.
  useEffect(() => {
    if (!focusRequest || flip) return;
    const next = focusRequest.target;
    const id = next === "capabilities" ? "services-heading"
      : next === "process" ? "workflow-heading"
      : "book-heading-" + (next === "about" ? "manifesto" : next);
    const heading = document.getElementById(id);
    if (!heading) return;
    const scroll = heading.closest<HTMLElement>(".page-content");
    if (scroll && (next === "capabilities" || next === "process")) {
      if (reading) heading.scrollIntoView({ block: "start", behavior: "instant" });
      else scroll.scrollTop += heading.getBoundingClientRect().top - scroll.getBoundingClientRect().top - 16;
    }
    heading.focus({ preventScroll: true });
  }, [focusRequest, flip, reading]);

  const navigate = useCallback((next: NavigationTarget, direct = false): boolean => {
    if (transaction.current) return false;
    const from = indexFor(targetRef.current, sheets);
    const to = indexFor(next, sheets);
    if (next === targetRef.current && from === to) {
      syncLocation(next, "push");
      focusTarget(next);
      return true;
    }
    // Never leave focus inside a face that is about to become inert.
    document.getElementById("book-main")?.focus({ preventScroll: true });
    targetRef.current = next;
    setTarget(next);
    if (from === to || reduced || reading || !ready) {
      syncLocation(next, "push");
      focusTarget(next);
      return true;
    }
    const mode = direct || Math.abs(to - from) > 1 ? "jump" : "turn";
    const active: BookTransition = {
      id: ++serial.current, from, to, target: next, mode,
      duration: durationFor(from, to, isMobile, mode),
    };
    transaction.current = active;
    setFlip(active);
    return true;
  }, [sheets, reduced, reading, ready, isMobile, syncLocation, focusTarget]);

  const flipTo = useCallback((index: number) => {
    if (index < 0 || index > maxPage) return false;
    return navigate(targetFor(sheets[index].id));
  }, [maxPage, navigate, sheets]);

  return (
    <>
      <SiteHeader
        active={target}
        busy={!!flip}
        reading={reading}
        onToggleReading={() => {
          if (transaction.current) return;
          document.getElementById("book-main")?.focus({ preventScroll: true });
          setReading(v => !v);
          focusTarget(targetRef.current);
        }}
        onNavigate={(next) => navigate(next, true)}
      />
      <Book
        sheets={sheets}
        current={current}
        flip={flip}
        ready={ready}
        reduced={reduced}
        reading={reading}
        narrow={isMobile}
        onFlip={flipTo}
        onFlipComplete={finishFlip}
      />
    </>
  );
}
