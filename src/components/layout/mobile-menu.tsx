"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** The phone menu. The links are passed in, so they stay server-rendered. */
export function MobileMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    // Close when the visitor taps or tabs to something outside the menu,
    // so the open panel never covers what they moved to.
    const onLeave = (event: Event) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onLeave);
    document.addEventListener("focusin", onLeave);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onLeave);
      document.removeEventListener("focusin", onLeave);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="-mr-3 flex min-h-11 items-center gap-2 rounded-md px-3 font-semibold transition-colors duration-200 ease-out hover:bg-(--tone-raised) active:bg-(--tone-pressed)"
      >
        Menu
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="size-5 stroke-current stroke-2"
        >
          <path d={open ? "M4 4l12 12M16 4L4 16" : "M2 6h16M2 14h16"} />
        </svg>
      </button>
      <div
        id="mobile-menu"
        hidden={!open}
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setOpen(false);
        }}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] overflow-y-auto border-b border-(--tone-muted)/40 bg-ink"
      >
        {children}
      </div>
    </div>
  );
}
