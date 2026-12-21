"use client";
import { useEffect, useState, useRef, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { Eye, X } from "lucide-react";
import { Preview } from "../three/Preview";
const Art = dynamic(() => import("../three/Artwork"), { ssr: false });

export function Rows({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const floating = useRef<HTMLDivElement>(null);
  const [slug, set] = useState("");
  useEffect(() => {
    const rows = root.current!,
      panel = floating.current!;
    const query = matchMedia(
      "(hover:hover) and (pointer:fine) and (min-width:900px) and (prefers-reduced-motion:no-preference)",
    );
    const x = gsap.quickTo(panel, "x", { duration: 0.38, ease: "power3.out" });
    const y = gsap.quickTo(panel, "y", { duration: 0.38, ease: "power3.out" });
    let current = "";
    function clear() {
      if (current) {
        current = "";
        set("");
      }
    }
    function move(e: PointerEvent) {
      const row = (e.target as Element).closest<HTMLElement>("[data-preview]");
      if (!query.matches || !row || e.pointerType !== "mouse") return clear();
      const r = row.getBoundingClientRect();
      const w = panel.offsetWidth,
        h = panel.offsetHeight;
      const above = r.top > h + 80;
      const top = above ? r.top - h - 20 : r.bottom + 20;
      const left = Math.max(
        14,
        Math.min(innerWidth - w - 14, e.clientX - w * 0.24),
      );
      const dest = Math.max(
        10,
        Math.min(innerHeight - h - 10, top + (e.clientY - r.top) * 0.09),
      );
      if (!current) gsap.set(panel, { x: left, y: dest });
      x(left);
      y(dest);
      if (row.dataset.preview !== current) {
        current = row.dataset.preview!;
        set(current);
      }
    }
    rows.addEventListener("pointermove", move);
    rows.addEventListener("pointerleave", clear);
    window.addEventListener("scroll", clear);
    query.addEventListener("change", clear);
    return () => {
      rows.removeEventListener("pointermove", move);
      rows.removeEventListener("pointerleave", clear);
      window.removeEventListener("scroll", clear);
      query.removeEventListener("change", clear);
      x.tween.kill();
      y.tween.kill();
    };
  }, []);
  return (
    <div ref={root}>
      {children}
      <div className="floating preview" ref={floating} aria-hidden>
        <AnimatePresence>
          {slug && (
            <motion.div
              key={slug}
              initial={{ opacity: 0, y: 12, rotate: -4 }}
              animate={{ opacity: 1, y: 0, rotate: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
            >
              <Art slug={slug} alternate={false} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function InlinePreview({ slug, name }: { slug: string; name: string }) {
  const [open, toggle] = useState(false);
  const reduced = useReducedMotion();
  return (
    <>
      <button
        className="inspect"
        aria-label={"Preview " + name}
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        {open ? <X /> : <Eye />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="inline-art"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.35 }}
          >
            <Preview slug={slug} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Marquee({ children }: { children: ReactNode }) {
  const [paused, pause] = useState(false);
  return (
    <div className="marquee" data-hold={paused}>
      <div className="belt">
        <div className="track">
          <div>{children}</div>
          <div aria-hidden>{children}</div>
        </div>
      </div>
      <button aria-pressed={paused} onClick={() => pause(!paused)}>
        {paused ? "Resume movement" : "Pause movement"}
      </button>
    </div>
  );
}
