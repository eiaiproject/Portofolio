"use client";

import {
  useEffect, useRef, type CSSProperties,
  type MouseEvent, type PointerEvent, type ReactNode, type TransitionEvent,
} from "react";
import { flushSync } from "react-dom";
import type { MotionMode } from "@/lib/book-motion";

export interface BookSheet {
  id: string;
  front: ReactNode;
  back: ReactNode;
}
export interface BookTransition {
  id: number;
  from: number;
  to: number;
  target: string;
  mode: MotionMode;
  duration: number;
}
type BookProps = Readonly<{
  sheets: BookSheet[];
  current: number;
  flip: BookTransition | null;
  ready: boolean;
  reduced: boolean;
  reading: boolean;
  narrow: boolean;
  onFlip: (next: number) => boolean;
  onFlipComplete: (id: number) => void;
}>;

const interactive = (el: EventTarget | null) =>
  el instanceof Element && !!el.closest("a, button, input, select, textarea, [contenteditable]");

type Drag = {
  pointer: number; x: number; y: number; at: number;
  index?: number; el?: HTMLElement; angle?: number; direction?: number; originalZ?: string; settling?: Animation;
};

export default function Book({ sheets, current, flip, ready, reduced, reading, narrow, onFlip, onFlipComplete }: BookProps) {
  const busy = flip !== null;
  const maxPage = sheets.length - 1;
  const moving = flip?.mode === "turn" ? Math.min(flip.from, flip.to) : -1;
  const wrap = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const sheetEls = useRef(new Map<number, HTMLDivElement>());
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);
  const suppressUntil = useRef(0);

  // One fallback belongs to one transaction. A stale event cannot complete a
  // different transaction because the parent checks the immutable ID.
  useEffect(() => {
    if (!flip) return;
    const id = flip.id;
    const timer = window.setTimeout(() => onFlipComplete(id), flip.duration + 150);
    return () => window.clearTimeout(timer);
  }, [flip, onFlipComplete]);

  useEffect(() => {
    const mark = (el: HTMLElement) => {
      el.classList.toggle("has-overflow",
        el.scrollHeight > el.clientHeight + 1 &&
        el.scrollTop < el.scrollHeight - el.clientHeight - 8);
    };
    const pages = Array.from(root.current?.querySelectorAll<HTMLElement>(".page-content") ?? []);
    const refresh = () => pages.forEach(mark);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(refresh);
    pages.forEach(el => {
      observer?.observe(el);
      Array.from(el.children).forEach(child => observer?.observe(child));
      el.addEventListener("scroll", refresh, { passive: true });
    });
    refresh();
    document.fonts?.ready.then(refresh).catch(() => {});
    return () => {
      observer?.disconnect();
      pages.forEach(el => el.removeEventListener("scroll", refresh));
    };
  }, [sheets]);

  useEffect(() => {
    // Reset incoming spread, but not same-sheet navigation within a section.
    for (const i of [current, current - 1]) {
      sheetEls.current.get(i)?.querySelectorAll<HTMLElement>(".page-content").forEach(el => {
        el.scrollTop = 0;
      });
    }
    // Warm only the visible and adjacent spread. Decode is best-effort; never
    // hold navigation hostage to a slow or broken network request.
    for (const i of [current - 1, current, current + 1]) {
      sheetEls.current.get(i)?.querySelectorAll<HTMLImageElement>("img").forEach(img => {
        img.decode?.().catch(() => {});
      });
    }
  }, [current]);

  const clearDrag = (committed = false) => {
    const active = drag.current;
    if (active?.el) {
      active.settling?.cancel();
      active.el.style.removeProperty("transform");
      active.el.style.zIndex = committed ? String(100 + (active.index ?? 0)) : (active.originalZ ?? "");
      active.el.classList.remove("sheet-dragging");
    }
    drag.current = null;
  };

  useEffect(() => {
    return () => clearDrag();
  }, [narrow, reduced, reading]);

  useEffect(() => {
    if (drag.current?.settling) clearDrag();
  }, [current]);

  const pointerDown = (e: PointerEvent<HTMLDivElement>) => {
    clearDrag();
    suppressClick.current = false;
    if (reading || busy || interactive(e.target) || !e.isPrimary || e.button !== 0) return;
    drag.current = { pointer: e.pointerId, x: e.clientX, y: e.clientY, at: performance.now() };
  };

  // Pick up the sheet that is about to turn under the finger. Returns null for
  // a vertical scroll, a sub-threshold move, or a turn past either cover.
  const beginDrag = (d: Drag, e: PointerEvent<HTMLDivElement>, dx: number, dy: number): HTMLDivElement | null => {
    if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { clearDrag(); return null; }
    if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.4) return null;
    const direction = dx < 0 ? 1 : -1;
    const index = direction === 1 ? current : current - 1;
    if (current + direction < 0 || current + direction > maxPage) return null;
    const el = sheetEls.current.get(index);
    if (!el) return null;
    d.el = el; d.index = index; d.direction = direction; d.originalZ = el.style.zIndex;
    el.classList.add("sheet-dragging");
    el.style.zIndex = "120";
    e.currentTarget.setPointerCapture(e.pointerId);
    return el;
  };

  const pointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId || busy || d.settling) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.hypot(dx, dy) > 10) suppressClick.current = true;
    if (!narrow || reduced || e.pointerType !== "touch") return;
    const el = d.el ?? beginDrag(d, e, dx, dy);
    if (!el) return;
    const fraction = Math.min(1, Math.max(0, (e.clientX - d.x) * -d.direction! /
      Math.max(1, wrap.current?.clientWidth ?? 300)));
    d.angle = d.direction === 1 ? -180 * fraction : -180 + 180 * fraction;
    el.style.transform = "rotateY(" + d.angle + "deg)";
  };

  const pointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    const swipe = e.pointerType === "touch" && narrow && Math.abs(dx) >= 48 &&
      Math.abs(dx) >= Math.abs(dy) * 1.4;
    let committed = false;
    if (swipe) {
      suppressClick.current = true;
      suppressUntil.current = performance.now() + 350;
      const direction = d.direction ?? (dx < 0 ? 1 : -1);
      const commit = Math.abs(dx) >= (wrap.current?.clientWidth ?? 300) * .28 ||
        Math.abs(dx) / Math.max(1, performance.now() - d.at) > .35;
      if (commit && (dx < 0 ? 1 : -1) === direction && current + direction >= 0 && current + direction <= maxPage) {
        // Commit the target while the dragged transform is still present;
        // removing the inline transform then transitions from finger position.
        flushSync(() => { committed = onFlip(current + direction); });
      }
    }
    if (!committed && d.el && d.angle !== undefined && !reduced) {
      const base = d.direction === 1 ? 0 : -180;
      const settle = d.el.animate([
        { transform: "rotateY(" + d.angle + "deg)" },
        { transform: "rotateY(" + base + "deg)" },
      ], { duration: 180, easing: "cubic-bezier(.2,0,0,1)", fill: "forwards" });
      d.settling = settle;
      settle.onfinish = () => { if (drag.current === d) clearDrag(); };
    } else clearDrag(committed);
  };

  const handleClick = (i: number) => (e: MouseEvent<HTMLDivElement>) => {
    if (reading || busy || suppressClick.current || performance.now() < suppressUntil.current ||
        interactive(e.target) || window.getSelection()?.toString()) return;
    if (i === 0 && current === 0) { onFlip(1); return; }
    const rect = e.currentTarget.getBoundingClientRect();
    const edge = Math.min(44, rect.width * .15);
    if (i === current && e.clientX >= rect.right - edge) onFlip(current + 1);
    else if (i < current && e.clientX <= rect.left + edge) onFlip(current - 1);
  };

  // One keyboard path for the whole reader: shortcuts work wherever focus sits
  // outside an interactive control, so no element needs its own key listener.
  useEffect(() => {
    const listener = (e: globalThis.KeyboardEvent) => {
      if (busy || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.querySelector('.site-nav[data-open="true"]') || interactive(e.target)) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        onFlip(current + (e.key === "ArrowRight" ? 1 : -1));
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [busy, current, onFlip]);

  const endTurn = (i: number) => (e: TransitionEvent<HTMLDivElement>) => {
    if (flip?.mode === "turn" && i === moving && e.target === e.currentTarget && e.propertyName === "transform") {
      onFlipComplete(flip.id);
    }
  };
  const settled = flip?.from ?? current;
  const chapterName = (id: string) => {
    if (id === "manifesto") return "About Me";
    if (id === "colophon") return "Working Together";
    return id.charAt(0).toUpperCase() + id.slice(1);
  };
  const name = chapterName(sheets[settled]?.id ?? "cover");
  const indicator = current === 0 ? "Cover" : String(current).padStart(2, "0") + " / " + String(maxPage).padStart(2, "0");
  const duration = flip?.duration ?? (narrow ? 500 : 600);
  const style = {
    "--flip-ms": duration + "ms",
    "--flip-ease": flip && (flip.from === 0 || flip.to === 0) ? "var(--ease-cover)" : "var(--ease-paper)",
  } as CSSProperties;

  return (
    <section ref={root} className="book-page" id="book-main" tabIndex={-1}
      aria-label="Portfolio book" aria-keyshortcuts="ArrowRight ArrowLeft">
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {settled === 0 ? "Cover" : "Page " + settled + " of " + maxPage + ": " + name}
      </p>
      <div className="book-3d">
        <div ref={wrap} style={style} data-ready={ready} data-animating={busy} data-reading={reading} data-motion={reduced ? "reduced" : "normal"}
          className={"book-wrap" + (current > 0 ? " book-open" : "") +
            (flip?.mode === "jump" ? " book-fast" : "")}
          onAnimationEnd={e => {
            if (flip?.mode === "jump" && e.target === e.currentTarget && e.animationName === "book-fast-fade") onFlipComplete(flip.id);
          }}>
          <div className="book-scene" onPointerDown={pointerDown} onPointerMove={pointerMove}
            onPointerUp={pointerEnd} onPointerCancel={() => clearDrag()} onLostPointerCapture={() => { if (!drag.current?.settling) clearDrag(); }}>
            <div className="book">
              <div className="book-base" aria-hidden="true" />
              {sheets.map((sheet, i) => {
                const backVisible = !narrow && i === current - 1;
                let zIndex = sheets.length - i;
                if (i < current) zIndex = i + 1;
                if (moving === i) zIndex = 100 + i;
                const classes = ["sheet", i < current && "sheet-flipped", i === current && "sheet-current",
                  i === 0 && "sheet-cover", i === moving && "sheet-flipping",
                  flip?.mode === "turn" && i === current && "sheet-revealed",
                  backVisible && "sheet-spread-back"].filter(Boolean).join(" ");
                return (
                  <div // NOSONAR -- pointer-only page-turn surface; keyboard parity lives in the labelled Prev/Next buttons and arrow keys.
                    key={sheet.id} className={classes} style={{ zIndex }}
                    ref={el => { if (el) sheetEls.current.set(i, el); else sheetEls.current.delete(i); }}
                    onClick={handleClick(i)} onTransitionEnd={endTurn(i)}>
                    <div className="sheet-front" inert={busy || i !== current}
                      aria-hidden={busy || i !== current ? true : undefined}>
                      {sheet.front}
                      {i === 0 && <button type="button" className="cover-open-button" onClick={() => onFlip(1)}>Open the Book <span aria-hidden="true">→</span></button>}
                    </div>
                    <div className="sheet-back" inert={busy || !backVisible}
                      aria-hidden={busy || !backVisible ? true : undefined}>{sheet.back}</div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="book-shadow" aria-hidden="true" />
        </div>
        <div className="book-controls">
          <button type="button" className="btn" onClick={() => onFlip(current - 1)}
            disabled={busy || current === 0} aria-label="Previous page">← Prev</button>
          <button type="button" className="book-position" aria-label="Open table of contents" disabled={busy}
            onClick={() => document.getElementById("contents-toggle")?.click()}>
            <span className="book-current-name">{chapterName(sheets[current]?.id ?? "cover")}</span>
            <span className="book-indicator">{indicator}</span>
          </button>
          <button type="button" className="btn" onClick={() => onFlip(current + 1)}
            disabled={busy || current === maxPage} aria-label="Next page">Next →</button>
        </div>
      </div>
    </section>
  );
}
