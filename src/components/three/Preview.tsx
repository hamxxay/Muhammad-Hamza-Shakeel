"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import "./preview.css";
const Artwork = dynamic(() => import("./Artwork"), { ssr: false });
export function Preview({ slug }: { slug: string }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, set] = useState(false);
  const [alternate, toggle] = useState(false);
  useEffect(() => {
    let inView = false;
    const sync = () => set(inView && !document.hidden);
    const watcher = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    watcher.observe(ref.current!);
    document.addEventListener("visibilitychange", sync);
    return () => {
      watcher.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return (
    <figure className="preview" ref={ref}>
      <button
        type="button"
        aria-pressed={alternate}
        aria-label="Toggle illustration detail"
        onClick={() => toggle(!alternate)}
      >
        {visible && <Artwork slug={slug} alternate={alternate} />}
      </button>
      <figcaption>
        {slug === "solar-energy-forecasting"
          ? "Illustrative comparison · Sample data"
          : "Interactive project illustration"}
      </figcaption>
    </figure>
  );
}
