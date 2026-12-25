"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { asset } from "@/lib/site";
import type { Project } from "@/types";
import "./deck.css";
const PHONE = "390";
export function Deck({
  slug,
  name,
  screens,
}: Pick<Project, "slug" | "name"> & Required<Pick<Project, "screens">>) {
  const root = useRef<HTMLDivElement>(null);
  const [turn, setTurn] = useState(0);
  const [manual, setManual] = useState(false);
  const panes = screens.filter(([id]) => id !== PHONE);
  const phone = screens.find(([id]) => id === PHONE);
  const front = turn % panes.length;
  useEffect(() => {
    if (manual) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      const el = root.current!;
      const { top, bottom } = el.getBoundingClientRect();
      if (
        reduced.matches ||
        document.hidden ||
        document.documentElement.hasAttribute("data-paused") ||
        el.matches(":hover, :focus-within") ||
        bottom < 0 ||
        top > innerHeight
      )
        return;
      setTurn((n) => n + 1);
    }, 4200);
    return () => clearInterval(timer);
  }, [manual]);
  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", String((e.clientX - r.left) / r.width - 0.5));
    el.style.setProperty("--y", String((e.clientY - r.top) / r.height - 0.5));
  }
  function level() {
    root.current!.style.removeProperty("--x");
    root.current!.style.removeProperty("--y");
  }
  const src = (id: string) => asset("/projects/" + slug + "-" + id + ".webp");
  return (
    <div className="deck" ref={root} onPointerMove={tilt} onPointerLeave={level}>
      <button
        type="button"
        aria-label={"Show next " + name + " screen"}
        onClick={() => {
          setManual(true);
          setTurn(turn + 1);
        }}
      >
        <span className="deck-stage">
          {panes.map(([id], i) => {
            const depth = (i - front + panes.length) % panes.length;
            return (
              <span
                key={id}
                className="pane"
                data-depth={depth}
                data-sent={turn > 0 && depth === panes.length - 1}
              >
                <Image
                  unoptimized
                  width={1440}
                  height={900}
                  alt=""
                  src={src(id)}
                />
              </span>
            );
          })}
          {phone && (
            <span className="pane phone">
              <Image
                unoptimized
                width={390}
                height={805}
                alt=""
                src={src(PHONE)}
              />
            </span>
          )}
        </span>
      </button>
      <span className="deck-caption" aria-live={manual ? "polite" : "off"}>
        {panes[front][2]}
      </span>
    </div>
  );
}
